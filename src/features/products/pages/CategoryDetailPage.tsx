import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Search, SlidersHorizontal } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import SectionReveal from '@/components/motion/SectionReveal';
import { categories, whatsapp } from '@/data/site';
import PageHero from '@/components/ui/PageHero';
import PageWrap from '@/components/ui/PageWrap';
import CategoryMedia from '../components/CategoryMedia';
import CatalogueItemCard from '../components/CatalogueItemCard';
import { partTypesForCategory, productsForCategory } from '../data/catalogue';

export default function CategoryDetailPage(){
 const {slug}=useParams();const [params]=useSearchParams();
 const reduce=useReducedMotion();
 const [partType,setPartType]=useState('all');
 const [search,setSearch]=useState('');
 const category=categories.find(c=>c.id===slug);
 const make=params.get('make')||'';
 const all=useMemo(()=>productsForCategory(slug||''),[slug]);
 const filtered=all.filter(p=>(partType==='all'||p.partType===partType)&&(`${p.title} ${p.ref} ${p.partType}`).toLowerCase().includes(search.toLowerCase().trim()));
 if(!category)return <PageWrap title="Category not found"><PageHero kicker="PARTS" title="CATEGORY NOT" emphasis="FOUND." description="Choose another component category."/><section className="detail-section"><Link className="btn btn-gold" to="/products">ALL CATEGORIES <ArrowUpRight size={18}/></Link></section></PageWrap>;
 const types=partTypesForCategory(category.id);
 return <PageWrap title={category.title}>
  <PageHero kicker={`COMPONENT CATEGORY / ${category.num}`} title={category.short.toUpperCase()} emphasis="PRODUCTS." description={category.description}/>
  <section className="detail-section">
   <SectionReveal className="detail-overview">
    <div><span className="eyebrow gold">EXPLORE INDIVIDUAL PARTS</span><h2>FIND THE<br/><em>RIGHT FIT.</em></h2>
      <p>Explore individual parts within {category.title.toLowerCase()}. The current entries are catalogue examples until Automic Lanka supplies verified part numbers, photographs and vehicle compatibility.</p>
      {make&&<p className="sku-selected-make">Selected vehicle make: <strong>{make}</strong>. Compatibility has not been confirmed.</p>}
      <div className="detail-actions"><a className="btn btn-gold" target="_blank" rel="noopener noreferrer" href={whatsapp(`Hello Automic Lanka, I'd like a quote for ${category.title}. Make: ${make||'[enter make]'}. Model/year: . Part number or VIN: .`)}>ASK ABOUT PARTS <ArrowUpRight size={17}/></a><Link to="/imports" className="btn btn-outline">SPECIAL ORDER <ArrowUpRight size={17}/></Link></div>
    </div>
    <div className="detail-art detail-art--category"><CategoryMedia categoryId={category.id} title={category.title}/><span>{category.num} / {category.title.toUpperCase()}</span></div>
   </SectionReveal>
   <div className="detail-heading"><span className="eyebrow gold">PRODUCT EXPLORER / {String(all.length).padStart(2,'0')} DEMO ENTRIES</span><h2>EXPLORE <em>THE PARTS.</em></h2>
    <p className="component-section-intro">Choose a part type to view Option 01, Option 02 and individual details. These are sample enquiry records, not advertised stock.</p>
   </div>
   <div className="sku-explorer sku-explorer--premium"><div className="sku-explorer__toolbar"><div><SlidersHorizontal size={18}/><strong>REFINE YOUR SEARCH</strong></div><span>{filtered.length} / {all.length} ENTRIES</span></div>
    <div className="sku-explorer__filters">
      <div className="sku-explorer__types" role="group" aria-label="Filter by part type"><button type="button" aria-pressed={partType==='all'} className={partType==='all'?'selected':''} onClick={()=>setPartType('all')}>ALL PARTS</button>{types.map(type=><button key={type} type="button" aria-pressed={partType===type} className={partType===type?'selected':''} onClick={()=>setPartType(type)}>{type}</button>)}</div>
      <label className="sku-search"><Search size={17}/><input aria-label="Search parts by name or demo reference" placeholder="Search name or reference..." value={search} onChange={e=>setSearch(e.target.value)}/></label>
    </div>
    <div className="sku-explorer__count">{filtered.length} SAMPLE LISTINGS <span>SUPPLIER DETAILS PENDING</span></div>
    {filtered.length?<motion.div layout={!reduce} className="sku-grid" aria-live="polite"><AnimatePresence mode="popLayout" initial={false}>{filtered.map(product=><CatalogueItemCard key={product.ref} product={product}/>)}</AnimatePresence></motion.div>:<div className="sku-empty">No examples match this filter. <button type="button" onClick={()=>{setSearch('');setPartType('all')}}>Clear filters</button></div>}
   </div>
   <p className="detail-fineprint">Preview catalogue only: AL references are internal demo identifiers, not OEM part numbers. Photos where present illustrate part types, not stock or certified fitment. The final catalogue requires client-approved part photographs, supplier brands, genuine part numbers and compatibility data.</p>
   <div className="detail-bottom"><Link to="/products">← ALL CATEGORIES</Link><Link to="/contact">CONTACT OUR TEAM <ArrowUpRight size={17}/></Link></div>
  </section>
 </PageWrap>;
}