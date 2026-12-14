import {Link,useParams} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import {categories,whatsapp} from '@/data/site';
import {categoryPhoto} from '@/data/brandAssets';
import PageHero from '@/components/ui/PageHero';
import PageWrap from '@/components/ui/PageWrap';
export default function CategoryDetailPage(){
 const {slug}=useParams();const category=categories.find(c=>c.id===slug);
 if(!category)return <PageWrap title="Category not found"><PageHero kicker="OUR PRODUCTS" title="CATEGORY NOT" emphasis="FOUND." description="Explore all the available part categories."/><section className="detail-section"><Link to="/products" className="btn btn-gold">BACK TO PRODUCTS <ArrowUpRight size={18}/></Link></section></PageWrap>;
 const photo=categoryPhoto(category.id);
 return <PageWrap title={category.title}><PageHero kicker={`COMPONENT CATEGORY / ${category.num}`} title={category.short.toUpperCase()} emphasis="COMPONENTS." description={category.description}/>
 <section className="detail-section">
  <div className="detail-overview">
   <div><span className="eyebrow gold">KNOW WHAT YOU NEED?</span><h2>LET'S FIND<br/><em>YOUR PART.</em></h2>
   <p>Provide your vehicle make, model, production year and OEM part number if available. Our team will discuss availability, possible alternatives, pricing and sourcing.</p>
   <div className="detail-actions"><a href={whatsapp(`Hi Automic Lanka, please quote ${category.title}. Vehicle make/model/year: . OEM/part number: .`)} target="_blank" rel="noreferrer" className="btn btn-gold">ASK ABOUT THIS CATEGORY <ArrowUpRight size={17}/></a>
   <Link className="btn btn-outline" to="/imports">SPECIAL IMPORTS <ArrowUpRight size={17}/></Link></div></div>
   <div className="detail-art detail-art--photo"><img src={photo.src} alt={`Reference photograph of ${photo.label}`} loading="lazy"/><span>{category.num} / {category.title.toUpperCase()} — REFERENCE PHOTO</span></div>
  </div>
  <div className="detail-heading"><span className="eyebrow gold">POPULAR ENQUIRIES</span><h2>PARTS IN THIS <em>SYSTEM.</em></h2></div>
  <div className="component-grid">{category.items.map((item,i)=><a href={whatsapp(`Hi Automic Lanka, I need a ${item}. My vehicle and part details: `)} target="_blank" rel="noreferrer" key={item}><span>{String(i+1).padStart(2,'0')}</span><strong>{item}</strong><ArrowUpRight size={19}/></a>)}</div>
  <p className="detail-fineprint">Reference images illustrate component types. They are not evidence of current inventory or specific vehicle compatibility. <a href={photo.source} target="_blank" rel="noreferrer">Image source and reuse terms</a>.</p>
  <div className="detail-bottom"><Link to="/products">← ALL CATEGORIES</Link><Link to="/contact">CONTACT OUR TEAM <ArrowUpRight size={17}/></Link></div>
 </section></PageWrap>;
}
