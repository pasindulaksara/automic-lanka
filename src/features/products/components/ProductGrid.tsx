import { ArrowUpRight, CircleHelp } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ProductCategory } from '../types/product';
import ProductCard from './ProductCard';

interface ProductGridProps { categories: ProductCategory[] }

export default function ProductGrid({ categories }: ProductGridProps) {
  return (
    <div className="product-grid">
      {categories.map((category, index) => <ProductCard category={category} index={index} key={category.id} />)}
      {categories.length === 0 && <div className="empty-results">
        <CircleHelp size={32} />
        <h3>NOT FINDING YOUR PART?</h3>
        <p>We can help you check special-order options.</p>
        <Link className="btn btn-gold" to="/contact">REQUEST A PART <ArrowUpRight size={17} /></Link>
      </div>}
    </div>
  );
}
