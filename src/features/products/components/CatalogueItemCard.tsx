import { ArrowUpRight, PackageSearch } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import type { CatalogueProduct } from '../data/catalogue';
export default function CatalogueItemCard({product}:{product:CatalogueProduct}){
 const [params]=useSearchParams();const reduce=useReducedMotion();const make=params.get('make');
 const detail=`/products/${product.categoryId}/${product.id}${make?'?make='+encodeURIComponent(make):''}`;
 return <motion.article layout={!reduce} initial={reduce?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={reduce?undefined:{opacity:0,scale:.97}} transition={{duration:.33,ease:[.22,1,.36,1]}} whileHover={reduce?undefined:{y:-5}} className="sku-card sku-card--premium">
  <Link to={detail} className="sku-card__media" aria-label={`See details for ${product.title}`}>
   {product.image?<img loading="lazy" src={product.image.src} alt={product.image.alt}/>:<div className="sku-card__awaiting"><PackageSearch size={44} strokeWidth={1}/><span>PHOTO PENDING</span></div>}
   <span className="sku-card__number">OPTION {String(product.variant).padStart(2,'0')}</span><span className="sku-card__visual-label">{product.image?'REFERENCE PHOTO':'SUPPLIER PHOTO REQUIRED'}</span>
  </Link>
  <div className="sku-card__content"><span className="sku-card__ref">PREVIEW / {product.ref}</span><h3>{product.title}</h3>
   <dl><div><dt>Brand</dt><dd>{product.manufacturer}</dd></div><div><dt>Part number</dt><dd>{product.oemNumber}</dd></div><div><dt>Availability</dt><dd>{product.availability}</dd></div></dl>
   <Link to={detail} className="sku-card__action">EXPLORE THIS PART <ArrowUpRight size={18}/></Link>
  </div>
 </motion.article>;
}