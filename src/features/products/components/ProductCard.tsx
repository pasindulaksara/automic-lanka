import { ArrowUpRight, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ProductCategory } from '../types/product';

interface ProductCardProps { category: ProductCategory; index: number }

export default function ProductCard({ category, index }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-card-top"><span>COMPONENT GROUP / {category.num}</span><ArrowUpRight size={21} /></div>
      <div className={`product-symbol product-symbol-${index % 4}`}><Wrench size={46} strokeWidth={1.1} /><span className="product-outline">{category.num}</span></div>
      <div className="product-card-content">
        <span className="product-card-kicker">AUTOMOTIVE PARTS</span>
        <h3>{category.title}</h3>
        <p>{category.description}</p>
        <div className="chips">{category.items.slice(0, 3).map((item) => <span key={item}>{item}</span>)}</div>
        <Link to={`/products/${category.id}`}>EXPLORE COMPONENTS <ArrowUpRight size={17} /></Link>
      </div>
    </article>
  );
}
