import { useMemo, useState } from "react";

/**
 * Reusable case-insensitive search hook across specified row keys.
 */
export function useTableSearch(items, keys) {
  const [query, setQuery] = useState("");

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toUpperCase();
    if (!normalized) return items;

    return items.filter((item) =>
      keys.some((key) =>
        String(item?.[key] ?? "")
          .toUpperCase()
          .includes(normalized)
      )
    );
  }, [items, keys, query]);

  return { query, setQuery, filteredItems };
}
