import { useLayoutEffect, useState } from 'react';

export function useSecret<T>() {
  const [secret, setSecret] = useState<T | null>(null);

  useLayoutEffect(() => () => setSecret(null), []);

  return [secret, setSecret] as const;
}
