import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ProductCategory } from '../types/product';
import CategoryMedia from './CategoryMedia';
interface ProductCardProps {category:ProductCategory;index:number}
export default function ProductCard({category}:ProductCardProps){
 return <article className="product-card product-card--photo">
   <div className="product-card-top"><span>COMPONENT GROUP / {category.num}</span><ArrowUpRight size={21}/></div>
   <Link to={`/products/${category.id}`} className="product-photo" aria-label={`Explore ${category.title}`}><CategoryMedia categoryId={category.id} title={category.title}/></Link>
   <div className="product-card-content"><span className="product-card-kicker">AUTOMOTIVE PARTS</span><h3>{category.title}</h3><p>{category.description}</p>
    <div className="chips">{category.items.slice(0,3).map(item=><span key={item}>{item}</span>)}</div>
    <Link to={`/products/${category.id}`}>EXPLORE COMPONENTS <ArrowUpRight size={17}/></Link>
   </div>
 </article>;
}
