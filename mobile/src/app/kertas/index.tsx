import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';
import { brand, spacing, type } from '../../constants/theme';
import { Screen, StackHeader } from '../../components/layout';
import { List, ListRow, Segmented } from '../../components/ui';
import { useApp } from '../../store/AppProvider';
import { papers, paperTitle } from '../../data/papers';
import { PAPER_SOURCE, type Paper } from '../../data/papers/paper';
import { shortDate } from '../../utils/date';

export default function PaperList() {
  const { state } = useApp();
  const [scope, setScope] = useState<Paper['scope']>(state.profile.form === 5 ? 'T4T5' : 'T4');
  const items = papers.filter((p) => p.scope === scope);

  return (
    <Screen header={<StackHeader title="Kertas 1 penuh" subtitle="Latihan SPM" />}>
      <Text style={type.body}>
        40 soalan objektif, 1 jam. Jawapan disemak selepas anda hantar. Anda boleh keluar dan sambung semula kemudian.
      </Text>

      <Segmented<Paper['scope']>
        value={scope}
        onChange={setScope}
        options={[
          { value: 'T4', label: 'Tingkatan 4' },
          { value: 'T4T5', label: 'Gabungan' },
        ]}
        style={{ marginTop: spacing.xl, marginBottom: spacing.md }}
      />
      <List>
        {items.map((p) => {
          const tries = state.paperAttempts.filter((a) => a.paperId === p.id);
          const best = tries.reduce((m, a) => Math.max(m, a.score), -1);
          const inProgress = state.paperDraft?.paperId === p.id;
          const sub = inProgress
            ? 'Sedang dijawab. Ketik untuk sambung.'
            : tries.length
              ? `Skor terbaik ${best}/${p.q.length}. Cubaan terakhir ${shortDate(tries[0].at)}.`
              : 'Belum dicuba.';
          return (
            <ListRow
              key={p.id}
              lead={String(p.set)}
              title={paperTitle(p)}
              subtitle={sub}
              value={best >= 0 ? `${Math.round((best / p.q.length) * 100)}%` : undefined}
              onPress={() => router.push(`/kertas/${p.id}`)}
            />
          );
        })}
      </List>
      <List style={{ marginTop: spacing.md }}>
        <ListRow
          icon="document-text"
          iconTone="gold"
          title="Mahu lebih banyak set?"
          subtitle="150 set Kertas 1 dalam Bank Soalan PDF"
          onPress={() => router.push('/bank?k=1')}
        />
      </List>

      <Text style={styles.note}>{PAPER_SOURCE}</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  note: { ...type.small, fontSize: 12, marginTop: spacing.xl, color: brand.navy, opacity: 0.6 },
});
