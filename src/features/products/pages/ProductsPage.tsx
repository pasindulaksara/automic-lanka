import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '@/components/ui/PageHero';
import PageWrap from '@/components/ui/PageWrap';
import ProductFilters from '../components/ProductFilters';
import ProductGrid from '../components/ProductGrid';
import { useProductFilters } from '../hooks/useProductFilters';

export default function ProductsPage() {
  const { category, setCategory, query, setQuery, make, setMake, filtered } = useProductFilters();

  return (
    <PageWrap title="Parts & Products">
      <PageHero kicker="THE COMPONENTS / PRODUCT EXPLORER" title="FIND YOUR" emphasis="RIGHT PART." description="Browse our parts categories, then send your vehicle details for availability, fitment and pricing confirmation." />
      <section className="catalog">
        <div className="catalog-intro"><div><span className="eyebrow gold">PRODUCT CATEGORIES</span><h2>ENGINEERED FOR<br /><em>EVERY JOURNEY.</em></h2></div><span className="catalog-count">{String(filtered.length).padStart(2, '0')} / 08 CATEGORIES</span></div>
        <ProductFilters category={category} setCategory={setCategory} query={query} setQuery={setQuery} make={make} setMake={setMake} />
        <div className="catalog-note">{make === 'all' ? 'Select your vehicle make to include it in the enquiry.' : `Selected vehicle make: ${make}. Confirm exact fitment with our team.`}<span>These are enquiry categories, not live stock listings.</span></div>
        <ProductGrid categories={filtered} />
      </section>
      <section className="catalog-cta"><div><span className="eyebrow gold">HARD TO FIND?</span><h2>NOT IN THE CATALOGUE?<br /><em>ASK US ANYWAY.</em></h2></div><Link className="btn btn-gold" to="/contact">REQUEST A SPECIAL ORDER <ArrowUpRight size={18} /></Link></section>
    </PageWrap>
  );
}
