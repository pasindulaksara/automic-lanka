import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { categories } from '@/data/site';

export function useProductFilters() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [make, setMake] = useState('all');
  const category = params.get('category') || 'all';
  const setCategory = (next: string) => setParams(next === 'all' ? {} : { category: next });

  const filtered = useMemo(() => categories.filter((item) => {
    const matchesCategory = category === 'all' || item.id === category;
    const searchText = `${item.title} ${item.description} ${item.items.join(' ')}`.toLowerCase();
    return matchesCategory && searchText.includes(query.toLowerCase());
  }), [category, query]);

  return { category, setCategory, query, setQuery, make, setMake, filtered };
}
