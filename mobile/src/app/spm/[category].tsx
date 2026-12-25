import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { spacing, type } from '../../constants/theme';
import { Screen, StackHeader } from '../../components/layout';
import { EmptyState, List, ListRow, Segmented } from '../../components/ui';
import { useApp } from '../../store/AppProvider';
import { spmCategories, spmRows } from '../../data/spm';
import { bankSetOf } from '../../data/bank';
import { setLabel } from '../../data/k2/k2';
import { PAPER_SOURCE } from '../../data/papers/paper';
import { getChapter, getChaptersByForm } from '../../data/syllabus';
import type { Form } from '../../types/content';

const SCOPE = { t4: 'T4', t5: 'T5', gab: 'T4T5' } as const;

/** Kertas 2 questions by chapter: first the chapters, then (with ?bab=) every question of that chapter. */
export default function SpmCategoryScreen() {
  const { category, bab } = useLocalSearchParams<{ category: string; bab?: string }>();
  const { state } = useApp();
  const [form, setForm] = useState<Form>(state.profile.form);
  const cat = spmCategories.find((c) => c.id === category);
  if (cat?.id === 'k1') return <Redirect href="/bank?k=1" />;
  if (!cat) {
    return (
      <Screen header={<StackHeader title="Latihan SPM" />}>
        <EmptyState title="Kategori tidak dijumpai" message="Sila pilih semula daripada senarai." action="Kembali" onAction={() => router.replace('/spm')} />
      </Screen>
    );
  }
  const id = cat.id;
  const name = id === 'kbat' ? 'KBAT' : `${cat.title} ${cat.short.toLowerCase()}`;
  const chapter = bab ? getChapter(bab) : undefined;

  if (chapter) {
    return (
      <Screen header={<StackHeader title={`Bab ${chapter.number}. ${chapter.title}`} subtitle={`${name}, Tingkatan ${chapter.form}`} />}>
        <List>
          {spmRows(id, chapter.id).map((r) => {
            const mark = state.k2Marks[r.id];
            const set = bankSetOf(r.setId);
            return (
              <ListRow
                key={r.id}
                title={r.title}
                subtitle={`${set ? setLabel({ scope: SCOPE[set.scope], set: set.set }) : ''}. ${r.marks} markah.`}
                value={mark ? `${mark.score}/${mark.total}` : undefined}
                onPress={() => router.push(`/spm/soalan/${r.id}`)}
                numberOfLines={id === 'kbat' ? 8 : 2}
              />
            );
          })}
        </List>
        <Text style={styles.note}>{PAPER_SOURCE}</Text>
      </Screen>
    );
  }

  return (
    <Screen header={<StackHeader title={name} subtitle="Mengikut bab" />}>
      <Text style={type.body}>{cat.description}</Text>
      <Segmented<Form>
        value={form}
        onChange={setForm}
        options={[
          { value: 4, label: 'Tingkatan 4' },
          { value: 5, label: 'Tingkatan 5' },
        ]}
        style={{ marginTop: spacing.lg, marginBottom: spacing.md }}
      />
      <List>
        {getChaptersByForm(form).map((c) => {
          const rows = spmRows(id, c.id);
          const marked = rows.filter((r) => state.k2Marks[r.id]).length;
          return (
            <ListRow
              key={c.id}
              lead={String(c.number)}
              title={c.title}
              subtitle={`${rows.length} soalan${marked ? `, ${marked} sudah ditanda` : ''}`}
              onPress={rows.length ? () => router.push(`/spm/${id}?bab=${c.id}`) : undefined}
            />
          );
        })}
      </List>
      <Text style={styles.note}>{PAPER_SOURCE}</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  note: { ...type.small, fontSize: 12, marginTop: spacing.xl },
});
