import { Redirect } from 'expo-router';

/** Kertas 1 papers are listed in the Bank Soalan. */
export default function PaperList() {
  return <Redirect href="/bank?k=1" />;
}
