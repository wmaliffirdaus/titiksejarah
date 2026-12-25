import { useEffect, useState } from 'react';
import { ActivityIndicator, Linking, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { brand, colors, spacing, type } from '../../constants/theme';
import { Screen, StackHeader } from '../../components/layout';
import { Button, EmptyState, IconButton, Segmented } from '../../components/ui';
import { PdfView } from '../../components/PdfView';
import { useApp } from '../../store/AppProvider';
import {
  bankDownloadUrl,
  bankFileId,
  bankId,
  bankPreviewUrl,
  bankScopeLabel,
  bankTitle,
  getBankSet,
  interactivePaperId,
  SETS_PER_GROUP,
  type BankDoc,
} from '../../data/bank';

export default function BankViewer() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state, dispatch } = useApp();
  const insets = useSafeAreaInsets();
  const [doc, setDoc] = useState<BankDoc>('soalan');
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [attempt, setAttempt] = useState(0);
  const set = getBankSet(id);
  const setId = set?.id;

  useEffect(() => {
    if (setId) dispatch({ type: 'openBankSet', setId });
  }, [setId, dispatch]);

  if (!set) {
    return (
      <Screen header={<StackHeader title="Bank Soalan PDF" />}>
        <EmptyState
          title="Set tidak dijumpai"
          message="Sila pilih semula daripada senarai."
          action="Ke senarai set"
          onAction={() => router.replace('/bank')}
        />
      </Screen>
    );
  }

  const done = !!state.bankDone[set.id];
  const paperId = interactivePaperId(set);
  const fileId = bankFileId(set, doc);
  const show = (d: BankDoc) => {
    if (d === doc) return;
    setDoc(d);
    setStatus('loading');
  };
  // Moving between sets replaces the page, so Back always returns to the list.
  const move = (n: number) => {
    setDoc('soalan');
    setStatus('loading');
    router.replace(`/bank/${bankId(set.kertas, set.scope, n)}`);
  };

  return (
    <View style={styles.root}>
      <StackHeader
        title={bankTitle(set)}
        subtitle={bankScopeLabel(set)}
        onBack={() => (router.canGoBack() ? router.back() : router.replace('/bank'))}
        right={<IconButton icon="download-outline" label="Muat turun PDF" onPress={() => void Linking.openURL(bankDownloadUrl(fileId))} />}
      />
      <View style={styles.tabs}>
        <Segmented<BankDoc>
          value={doc}
          onChange={show}
          options={[
            { value: 'soalan', label: 'Soalan' },
            { value: 'skema', label: 'Skema jawapan' },
          ]}
        />
      </View>

      <View style={styles.page}>
        {status === 'failed' ? (
          <View style={styles.cover}>
            <EmptyState
              title="PDF tidak dapat dibuka"
              message="Semak sambungan internet anda, kemudian cuba lagi."
              action="Cuba lagi"
              onAction={() => {
                setAttempt((n) => n + 1);
                setStatus('loading');
              }}
            />
          </View>
        ) : (
          <PdfView
            key={`${fileId}-${attempt}`}
            fileId={fileId}
            downloadUrl={bankDownloadUrl(fileId)}
            previewUrl={bankPreviewUrl(fileId)}
            title={`${bankTitle(set)}, ${doc}`}
            onLoaded={() => setStatus((s) => (s === 'failed' ? s : 'ready'))}
            onFailed={() => setStatus('failed')}
          />
        )}
        {status === 'loading' ? (
          <View style={styles.cover} pointerEvents="none">
            <ActivityIndicator color={brand.navy} />
            <Text style={[type.small, { marginTop: spacing.md }]}>Membuka PDF</Text>
          </View>
        ) : null}
      </View>

      <View style={[styles.bar, { paddingBottom: insets.bottom + spacing.md }]}>
        <IconButton
          icon="chevron-back"
          label="Set sebelumnya"
          onPress={() => set.set > 1 && move(set.set - 1)}
          color={set.set > 1 ? brand.navy : colors.borderStrong}
          style={styles.step}
        />
        {paperId ? (
          <Button
            label="Jawab"
            icon="timer-outline"
            variant="secondary"
            onPress={() => router.push(`/kertas/${paperId}`)}
            style={styles.action}
          />
        ) : null}
        <Button
          label={done ? 'Siap' : 'Tanda siap'}
          icon={done ? 'checkmark-circle' : undefined}
          variant={done ? 'primary' : 'gold'}
          onPress={() => dispatch({ type: 'setBankDone', setId: set.id, done: !done })}
          style={[styles.action, { flex: 1 }]}
        />
        <IconButton
          icon="chevron-forward"
          label="Set seterusnya"
          onPress={() => set.set < SETS_PER_GROUP && move(set.set + 1)}
          color={set.set < SETS_PER_GROUP ? brand.navy : colors.borderStrong}
          style={styles.step}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  tabs: { paddingHorizontal: spacing.lg, paddingBottom: spacing.md },
  page: {
    flex: 1,
    backgroundColor: colors.background,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  cover: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  bar: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.md, paddingTop: spacing.md },
  action: { paddingHorizontal: spacing.md },
  step: { width: 46, height: 46, borderRadius: 23, backgroundColor: brand.white },
});
