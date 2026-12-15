import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, PackageSearch } from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import PageWrap from '@/components/ui/PageWrap';
import { categories, whatsapp } from '@/data/site';
import { productForId, productsForCategory } from '../data/catalogue';

export default function ProductDetailPage(){
 const {slug,productId}=useParams();
 const [params]=useSearchParams();
 const product=productForId(slug||'',productId||'');
 const category=categories.find(c=>c.id===slug);
 if(!product||!category)return <PageWrap title="Product not found"><PageHero kicker="CATALOGUE" title="PRODUCT NOT" emphasis="FOUND." description="Explore our automotive parts categories."/><section className="detail-section"><Link className="btn btn-gold" to="/products">BROWSE PARTS <ArrowUpRight size={18}/></Link></section></PageWrap>;
 const make=params.get('make')||'';
 const message=`Hello Automic Lanka, I am interested in ${product.title}. Preview ref: ${product.ref}. Vehicle make: ${make||'[make]'}. Model: . Year: . VIN/OEM number: . Please confirm fitment, brand, stock and price.`;
 const others=productsForCategory(product.categoryId).filter(p=>p.partType===product.partType&&p.id!==product.id);
 return <PageWrap title={product.title}>
  <PageHero kicker={`PRODUCT ENQUIRY / ${product.ref}`} title={product.partType.toUpperCase()} emphasis={`OPTION ${String(product.variant).padStart(2,'0')}.`} description="Individual sample listing — full product data is pending client confirmation."/>
  <section className="sku-detail">
   <Link className="sku-back" to={`/products/${category.id}${make?'?make='+encodeURIComponent(make):''}`}><ArrowLeft size={17}/> BACK TO {category.short.toUpperCase()}</Link>
   <div className="sku-detail__layout">
    <div className="sku-detail__media">
     {product.image?<img src={product.image.src} alt={product.image.alt}/>:<div><PackageSearch size={70} strokeWidth={1.1}/><span>ORIGINAL PRODUCT PHOTO PENDING</span></div>}
     <span>CATALOGUE PREVIEW / NOT LIVE STOCK</span>
    </div>
    <div className="sku-detail__info">
     <span className="eyebrow gold">{category.title.toUpperCase()} / {product.ref}</span>
     <h2>{product.title}</h2>
     <p>{product.description}</p>
     <dl>
      <div><dt>Product reference</dt><dd>{product.ref} <small>(internal preview ID)</small></dd></div>
      <div><dt>Manufacturer / supplier</dt><dd>{product.manufacturer}</dd></div>
      <div><dt>OEM / aftermarket part number</dt><dd>{product.oemNumber}</dd></div>
      <div><dt>Technical specifications</dt><dd>{product.specification}</dd></div>
      <div><dt>Vehicle compatibility</dt><dd>{make?`${make} — confirmation required`:product.compatibility}</dd></div>
      <div><dt>Availability</dt><dd>{product.availability}</dd></div>
      <div><dt>Price</dt><dd>{product.price}</dd></div>
     </dl>
     <a href={whatsapp(message)} target="_blank" rel="noopener noreferrer" className="sku-detail__cta">REQUEST PRICE & FITMENT <ArrowUpRight size={20}/></a>
     <p className="sku-detail__disclaimer">Provide the vehicle year, exact model and VIN or OEM number for a compatibility enquiry. No availability or authorization claims are made by this sample entry.</p>
     {product.image&&<a href={product.image.source} target="_blank" rel="noopener noreferrer" className="sku-detail__credit">Reference image source{product.image.credit?' — '+product.image.credit:''}</a>}
    </div>
   </div>
   {others.length>0&&<div className="sku-detail__related"><span className="eyebrow gold">OTHER OPTIONS</span><h2>EXPLORE ALTERNATIVES</h2><div>{others.map(other=><Link key={other.id} to={`/products/${category.id}/${other.id}${make?'?make='+encodeURIComponent(make):''}`}>{other.title} <ArrowUpRight size={17}/></Link>)}</div></div>}
  </section>
 </PageWrap>;
}