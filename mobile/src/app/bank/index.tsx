import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { brand, colors, fonts, radius, spacing, type } from '../../constants/theme';
import { Screen, StackHeader } from '../../components/layout';
import { List, ListRow, ProgressBar, Segmented, Touchable } from '../../components/ui';
import { useApp } from '../../store/AppProvider';
import { setProgress } from '../../store/bank';
import { bankFormat, bankGroup, bankRoute, bankScopes, bankTitle, getBankSet, type BankKertas, type BankScope, type BankSet } from '../../data/bank';

const COLUMNS = 5;

export default function BankScreen() {
  const params = useLocalSearchParams<{ k?: string; s?: string }>();
  const { state } = useApp();
  const last = getBankSet(state.bankLast ?? undefined);
  const [kertas, setKertas] = useState<BankKertas>(params.k ? (params.k === '2' ? 2 : 1) : (last?.kertas ?? 1));
  const [scope, setScope] = useState<BankScope>(
    bankScopes.find((s) => s.id === params.s)?.id ?? last?.scope ?? (state.profile.form === 5 ? 't5' : 't4'),
  );

  const sets = bankGroup(kertas, scope);
  const progress = new Map(sets.map((s) => [s.id, setProgress(state, s)]));
  const isDone = (s: BankSet) => !!progress.get(s.id)?.done;
  const done = sets.filter(isDone).length;
  const rows = Array.from({ length: Math.ceil(sets.length / COLUMNS) }, (_, i) => sets.slice(i * COLUMNS, (i + 1) * COLUMNS));
  const open = (s: BankSet) => router.push(bankRoute(s));

  // Carry on with the paper opened last in this group, else the first set not done yet.
  const lastHere = last && last.kertas === kertas && last.scope === scope && !isDone(last) ? last : undefined;
  const next = lastHere ?? sets.find((s) => !isDone(s));

  return (
    <Screen header={<StackHeader title="Bank Soalan" subtitle="300 set latihan" />}>
      <Segmented<BankKertas>
        value={kertas}
        onChange={setKertas}
        options={[
          { value: 1, label: 'Kertas 1' },
          { value: 2, label: 'Kertas 2' },
        ]}
      />
      <Segmented<BankScope>
        value={scope}
        onChange={setScope}
        options={bankScopes.map((s) => ({ value: s.id, label: s.label }))}
        style={{ marginTop: spacing.sm }}
      />

      <View style={styles.summary}>
        <View style={{ flex: 1 }}>
          <Text style={type.heading}>{bankScopes.find((s) => s.id === scope)!.note}</Text>
          <Text style={[type.small, { marginTop: 2 }]}>{bankFormat[kertas]}</Text>
        </View>
        <Text style={styles.count} accessibilityLabel={`${done} daripada ${sets.length} set siap`}>
          {done}
          <Text style={styles.countOf}>/{sets.length} siap</Text>
        </Text>
      </View>
      <ProgressBar value={done / sets.length} height={6} style={{ marginTop: spacing.md }} />

      {next ? (
        <List style={{ marginTop: spacing.lg }}>
          <ListRow
            icon="create"
            iconTone="gold"
            title={lastHere ? `Sambung ${bankTitle(next)}` : `Mula ${bankTitle(next)}`}
            subtitle={lastHere ? 'Set terakhir yang anda buka' : 'Set seterusnya yang belum siap'}
            onPress={() => open(next)}
          />
        </List>
      ) : null}

      <Text style={[type.subheading, { marginTop: spacing.xl, marginBottom: spacing.md }]}>Pilih set</Text>
      <View style={{ gap: spacing.sm }}>
        {rows.map((row) => (
          <View key={row[0].id} style={styles.row}>
            {row.map((s) => {
              const p = progress.get(s.id)!;
              const isLast = s.id === lastHere?.id || p.started;
              return (
                <Touchable
                  key={s.id}
                  onPress={() => open(s)}
                  scaleTo={0.94}
                  style={[styles.tile, isLast && styles.tileLast, p.done && styles.tileDone]}
                  accessibilityLabel={`${bankTitle(s)}${p.done ? ', siap' : p.started ? ', belum habis' : ''}${p.percent !== null ? `, ${p.percent} peratus` : ''}`}
                >
                  <Text style={[styles.num, p.done && { color: brand.white }]}>{s.set}</Text>
                  {p.percent !== null ? (
                    <Text style={styles.percent}>{p.percent}%</Text>
                  ) : p.done ? (
                    <Ionicons name="checkmark" size={13} color={brand.gold} />
                  ) : null}
                </Touchable>
              );
            })}
          </View>
        ))}
      </View>

      <Text style={styles.note}>
        Semua set boleh dijawab tanpa internet. Skema ialah cadangan jawapan Titik Sejarah, bukan skema rasmi Lembaga Peperiksaan.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.md, marginTop: spacing.xl },
  count: { fontFamily: fonts.serif, fontSize: 26, lineHeight: 30, fontWeight: '700', color: brand.red },
  countOf: { fontFamily: fonts.sans, fontSize: 13, fontWeight: '400', color: colors.textMuted },
  row: { flexDirection: 'row', gap: spacing.sm },
  tile: {
    flex: 1,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: brand.white,
    borderWidth: 1.5,
    borderColor: colors.cardEdge,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileLast: { borderColor: brand.gold, backgroundColor: colors.goldSoft },
  tileDone: { backgroundColor: brand.navy, borderColor: brand.navy },
  num: { fontFamily: fonts.serif, fontSize: 20, lineHeight: 24, fontWeight: '700', color: brand.navy },
  percent: { fontFamily: fonts.sansMedium, fontSize: 11, lineHeight: 14, fontWeight: '600', color: brand.gold },
  note: { ...type.small, fontSize: 12, marginTop: spacing.xl },
});
