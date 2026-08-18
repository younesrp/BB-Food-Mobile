import { useCallback, useRef, useState } from 'react';

export function useDebounce<T extends (...args: unknown[]) => void>(
  fn: T,
  delay = 300,
) {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  return useCallback(
    (...args: Parameters<T>) => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => fn(...args), delay);
    },
    [fn, delay],
  );
}

export function useDebouncedValue<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState<T>(value);

  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (timeout.current) clearTimeout(timeout.current);
  timeout.current = setTimeout(() => setDebounced(value), delay);

  return debounced;
}
