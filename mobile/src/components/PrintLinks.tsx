import { Linking, Text, View } from 'react-native';
import { spacing, type } from '../constants/theme';
import { bankDownloadUrl, bankFileId, type BankDoc, type BankSet } from '../data/bank';
import { Button } from './ui';

/** Printable copies of a set, for students who want it on paper. */
export function PrintLinks({ set }: { set: BankSet }) {
  const open = (doc: BankDoc) => void Linking.openURL(bankDownloadUrl(bankFileId(set, doc))).catch(() => undefined);
  return (
    <View style={{ marginTop: spacing.xxl }}>
      <Text style={type.subheading}>Mahu cetak set ini?</Text>
      <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm }}>
        <Button label="Soalan PDF" variant="secondary" small onPress={() => open('soalan')} style={{ flex: 1 }} />
        <Button label="Skema PDF" variant="secondary" small onPress={() => open('skema')} style={{ flex: 1 }} />
      </View>
    </View>
  );
}
