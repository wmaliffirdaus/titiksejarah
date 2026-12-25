import { useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PREFIX = 'titiksejarah:jawapan:';

/**
 * Typed answers for one Kertas 2 question. They are kept under their own storage key, away from the main save,
 * because long essays would make that single record too large for Android to read back.
 */
export function useDraftAnswers(itemId: string) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const latest = useRef(answers);
  const dirty = useRef(false);

  useEffect(() => {
    let live = true;
    const key = PREFIX + itemId;
    const flush = () => {
      if (!dirty.current) return;
      dirty.current = false;
      const kept = Object.entries(latest.current).filter(([, v]) => v.trim());
      void (kept.length ? AsyncStorage.setItem(key, JSON.stringify(Object.fromEntries(kept))) : AsyncStorage.removeItem(key)).catch(() => undefined);
    };
    AsyncStorage.getItem(key)
      .then((raw) => {
        if (!live || !raw || dirty.current) return;
        latest.current = JSON.parse(raw);
        setAnswers(latest.current);
      })
      .catch(() => undefined);
    const timer = setInterval(flush, 1500);
    const sub = AppState.addEventListener('change', flush);
    return () => {
      live = false;
      clearInterval(timer);
      sub.remove();
      flush();
    };
  }, [itemId]);

  const setAnswer = (part: string, text: string) => {
    latest.current = { ...latest.current, [part]: text };
    dirty.current = true;
    setAnswers(latest.current);
  };
  return { answers, setAnswer };
}

/** Used when the student clears their progress. */
export async function clearDraftAnswers() {
  const keys = await AsyncStorage.getAllKeys();
  await AsyncStorage.multiRemove(keys.filter((k) => k.startsWith(PREFIX)));
}
