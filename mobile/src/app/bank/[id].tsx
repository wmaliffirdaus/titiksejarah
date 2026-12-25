import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { alpha, brand, fonts, radius, shadow, spacing, type } from '../../constants/theme';
import { Screen, StackHeader } from '../../components/layout';
import { Button, EmptyState, GoldFrame, List, ListRow, SectionHeader, TickRing } from '../../components/ui';
import { PrintLinks } from '../../components/PrintLinks';
import { useApp } from '../../store/AppProvider';
import { k2Result } from '../../store/bank';
import { bankRoute, bankScopeLabel, bankTitle, getBankSet, nextBankSet, practiceId, prevBankSet } from '../../data/bank';
import { getK2Set } from '../../data/k2';
import type { K2Question } from '../../data/k2/k2';
import { PAPER_SOURCE } from '../../data/papers/paper';
import { getChapter } from '../../data/syllabus';

/** One Kertas 2 set: its nine questions with the marks so far. Kertas 1 sets open as a timed paper instead. */
export default function BankSetScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state, dispatch } = useApp();
  const set = getBankSet(id);
  const setId = set?.id;

  useEffect(() => {
    if (setId) dispatch({ type: 'openBankSet', setId });
  }, [setId, dispatch]);

  if (set?.kertas === 1) return <Redirect href={bankRoute(set)} />;
  const paper = set && getK2Set(practiceId(set));
  if (!set || !paper) {
    return (
      <Screen header={<StackHeader title="Bank Soalan" />}>
        <EmptyState
          title="Set tidak dijumpai"
          message="Sila pilih semula daripada senarai."
          action="Ke senarai set"
          onAction={() => router.replace('/bank')}
        />
      </Screen>
    );
  }

  const result = k2Result(state, paper.id);
  const itemId = (q: K2Question) => `${paper.id}-s${q.n}`;
  const open = (q: K2Question) => router.push(`/spm/soalan/${itemId(q)}`);
  // Every struktur question is compulsory, then any three essays.
  const next = result.done ? undefined : paper.questions.find((q) => !state.k2Marks[itemId(q)]);
  const before = prevBankSet(set);
  const after = nextBankSet(set);

  const rows = (section: 'A' | 'B') => (
    <List>
      {paper.questions
        .filter((q) => q.section === section)
        .map((q) => {
          const ch = getChapter(q.chapterId);
          const mark = state.k2Marks[itemId(q)];
          return (
            <ListRow
              key={q.n}
              lead={String(q.n)}
              title={q.title}
              subtitle={ch ? `Tingkatan ${ch.form}, Bab ${ch.number}` : undefined}
              value={mark ? `${mark.score}/${mark.total}` : undefined}
              onPress={() => open(q)}
            />
          );
        })}
    </List>
  );

  return (
    <Screen
      header={
        <StackHeader
          title={bankTitle(set)}
          subtitle={bankScopeLabel(set)}
          onBack={() => (router.canGoBack() ? router.back() : router.replace(`/bank?k=2&s=${set.scope}`))}
        />
      }
    >
      <View style={styles.hero}>
        <GoldFrame />
        <View style={{ flex: 1 }}>
          <Text style={styles.heroTitle}>{result.done ? 'Set ini sudah siap' : 'Jawab, kemudian semak skema'}</Text>
          <Text style={styles.heroSub}>
            Struktur {result.struktur}/4, esei {Math.min(3, result.esei)}/3
          </Text>
          {next ? (
            <Button label={`${result.struktur + result.esei ? 'Sambung' : 'Mula'} soalan ${next.n}`} variant="gold" small onPress={() => open(next)} style={styles.heroButton} />
          ) : null}
        </View>
        <TickRing value={result.score} total={100} size={104} track={alpha(brand.white, 0.16)}>
          <Text style={styles.score}>{result.score}</Text>
          <Text style={styles.scoreOf}>/100</Text>
        </TickRing>
      </View>

      <SectionHeader title="Bahagian A, struktur" note="Jawab semua. 10 markah setiap soalan." style={{ marginTop: spacing.xl }} />
      {rows('A')}
      <SectionHeader title="Bahagian B, esei" note="Jawab mana-mana tiga. 20 markah setiap soalan." style={{ marginTop: spacing.xl }} />
      {rows('B')}

      <View style={styles.steps}>
        <Button
          label={before ? `Set ${before.set}` : 'Set pertama'}
          variant="secondary"
          disabled={!before}
          onPress={() => before && router.replace(bankRoute(before))}
          style={{ flex: 1 }}
        />
        <Button
          label={after ? `Set ${after.set}` : 'Set terakhir'}
          variant={result.done ? 'gold' : 'secondary'}
          disabled={!after}
          onPress={() => after && router.replace(bankRoute(after))}
          style={{ flex: 1 }}
        />
      </View>

      <PrintLinks set={set} />
      <Text style={styles.note}>{PAPER_SOURCE}</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: brand.navy,
    borderRadius: radius.xl,
    padding: spacing.xl,
    ...shadow.raised,
  },
  heroTitle: { fontFamily: fonts.serif, fontSize: 19, lineHeight: 25, fontWeight: '700', color: brand.white },
  heroSub: { ...type.small, color: alpha(brand.white, 0.72), marginTop: 4 },
  heroButton: { alignSelf: 'flex-start', marginTop: spacing.md },
  score: { fontFamily: fonts.serif, fontSize: 28, lineHeight: 32, fontWeight: '700', color: brand.white },
  scoreOf: { fontFamily: fonts.sans, fontSize: 11, color: alpha(brand.white, 0.7) },
  steps: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.xl },
  note: { ...type.small, fontSize: 12, marginTop: spacing.xl },
});
