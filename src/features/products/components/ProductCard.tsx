import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import type { ProductCategory } from '../types/product';
import CategoryMedia from './CategoryMedia';
interface ProductCardProps{category:ProductCategory;index:number}
export default function ProductCard({category,index}:ProductCardProps){
 const reduce=useReducedMotion();
 return <motion.article className="product-card product-card--photo product-card--premium" initial={reduce?false:{opacity:0,y:24}} whileInView={reduce?undefined:{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.5,delay:Math.min(index,3)*.07,ease:[.22,1,.36,1]}} whileHover={reduce?undefined:{y:-6}}>
  <div className="product-card-top"><span>COMPONENT GROUP / {category.num}</span><ArrowUpRight size={21}/></div>
  <Link to={`/products/${category.id}`} className="product-photo" aria-label={`Explore ${category.title}`}><CategoryMedia categoryId={category.id} title={category.title}/></Link>
  <div className="product-card-content"><span className="product-card-kicker">AUTOMOTIVE PARTS</span><h3>{category.title}</h3><p>{category.description}</p>
   <div className="chips">{category.items.slice(0,3).map(item=><span key={item}>{item}</span>)}</div><Link to={`/products/${category.id}`}>EXPLORE COMPONENTS <ArrowUpRight size={17}/></Link>
  </div>
 </motion.article>;
}