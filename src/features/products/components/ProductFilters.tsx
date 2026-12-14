import { Search, SlidersHorizontal, ChevronDown, Gauge } from 'lucide-react';
import { categories, makes } from '@/data/site';

interface ProductFiltersProps {
  category: string;
  setCategory: (value: string) => void;
  query: string;
  setQuery: (value: string) => void;
  make: string;
  setMake: (value: string) => void;
}

export default function ProductFilters({ category, setCategory, query, setQuery, make, setMake }: ProductFiltersProps) {
  return (
    <div className="filters">
      <label className="search-input"><Search size={19} /><input aria-label="Search parts" placeholder="Search parts, systems or components" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      <label className="filter-select"><SlidersHorizontal size={18} /><select aria-label="Product category" value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="all">All categories</option>
        {categories.map((item) => <option value={item.id} key={item.id}>{item.title}</option>)}
      </select><ChevronDown size={15} /></label>
      <label className="filter-select"><Gauge size={18} /><select aria-label="Vehicle make" value={make} onChange={(e) => setMake(e.target.value)}>
        <option value="all">All vehicle makes</option>
        {makes.map((item) => <option value={item} key={item}>{item}</option>)}
      </select><ChevronDown size={15} /></label>
    </div>
  );
}
