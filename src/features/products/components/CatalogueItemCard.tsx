import { ArrowUpRight, PackageSearch } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import type { CatalogueProduct } from '../data/catalogue';
export default function CatalogueItemCard({product}: {product:CatalogueProduct}){
 const [params]=useSearchParams();
 const make=params.get('make');
 const detail=`/products/${product.categoryId}/${product.id}${make?'?make='+encodeURIComponent(make):''}`;
 return <article className="sku-card">
  <Link to={detail} className="sku-card__media" aria-label={`See details for ${product.title}`}>
   {product.image?<img loading="lazy" src={product.image.src} alt={product.image.alt}/>:<div className="sku-card__awaiting"><PackageSearch size={39} strokeWidth={1.2}/><span>PRODUCT PHOTO PENDING</span></div>}
   <span className="sku-card__number">OPTION {String(product.variant).padStart(2,'0')}</span>
  </Link>
  <div className="sku-card__content">
   <span className="sku-card__ref">DEMO REF / {product.ref}</span>
   <h3>{product.title}</h3>
   <dl><div><dt>Part number</dt><dd>{product.oemNumber}</dd></div><div><dt>Brand</dt><dd>{product.manufacturer}</dd></div><div><dt>Availability</dt><dd>{product.availability}</dd></div></dl>
   <Link to={detail} className="sku-card__action">VIEW PRODUCT DETAILS <ArrowUpRight size={17}/></Link>
  </div>
 </article>;
}