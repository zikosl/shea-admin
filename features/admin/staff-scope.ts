import React from 'react';
import { staffApi, type ScopeOptions } from './staff-api';

export function useScopeOptions() {
  const [search, setSearch] = React.useState('');
  const [query, setQuery] = React.useState('');
  const [page, setPage] = React.useState(1);
  const [options, setOptions] = React.useState<ScopeOptions>({ partners: [], cities: [], hasMore: false });
  const [error, setError] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  React.useEffect(() => {
    const timer = setTimeout(() => { setQuery(search.trim()); setPage(1); }, 300);
    return () => clearTimeout(timer);
  }, [search]);
  React.useEffect(() => {
    let live = true;
    setBusy(true); setError('');
    void staffApi.scope(query, page).then(data => {
      if (live) setOptions(old => ({ ...data, partners: page === 1 ? data.partners
        : [...old.partners, ...data.partners.filter(p => !old.partners.some(o => o.userId === p.userId))] }));
    }).catch(() => { if (live) setError('Unable to load scope options.'); })
      .finally(() => { if (live) setBusy(false); });
    return () => { live = false; };
  }, [query, page]);
  return { search, setSearch, options, error, busy, more: () => setPage(p => p + 1) };
}
export function toggleScopeValue(value: string, item: string) {
  const parts = value.split(',').map(v => v.trim()).filter(Boolean);
  return (parts.includes(item) ? parts.filter(v => v !== item) : [...parts, item]).join(', ');
}
