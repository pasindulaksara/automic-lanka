import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categoryPhoto } from '@/data/brandAssets';
import type { ProductCategory } from '../types/product';
interface ProductCardProps { category: ProductCategory; index: number }
export default function ProductCard({category,index}:ProductCardProps){
 const photo=categoryPhoto(category.id);
 const [failed,setFailed]=useState(false);
 return <article className="product-card product-card--photo">
  <div className="product-card-top"><span>COMPONENT GROUP / {category.num}</span><ArrowUpRight size={20}/></div>
  <Link to={`/products/${category.id}`} className="product-photo" aria-label={`Explore ${category.title}`}>
   {!failed&&<img src={photo.src} alt={`Reference photograph: ${photo.label}`} loading="lazy" onError={()=>setFailed(true)}/>}
   <span className="product-photo-index">{category.num}</span>
   <span className="product-photo-caption">REFERENCE IMAGE / NOT LIVE INVENTORY</span>
  </Link>
  <div className="product-card-content"><span className="product-card-kicker">AUTOMOTIVE COMPONENTS</span>
   <h3>{category.title}</h3><p>{category.description}</p>
   <div className="chips">{category.items.slice(0,3).map(item=><span key={item}>{item}</span>)}</div>
   <Link to={`/products/${category.id}`}>EXPLORE COMPONENTS <ArrowUpRight size={17}/></Link>
  </div>
 </article>;
}
