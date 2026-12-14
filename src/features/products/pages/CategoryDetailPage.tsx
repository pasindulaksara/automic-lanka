import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { categories, whatsapp } from '@/data/site';
import PageHero from '@/components/ui/PageHero';
import PageWrap from '@/components/ui/PageWrap';
import CategoryMedia from '../components/CategoryMedia';
import ComponentCard from '../components/ComponentCard';
import { partVisuals } from '@/data/partVisuals';

export default function CategoryDetailPage(){
  const { slug } = useParams();
  const category=categories.find(c=>c.id===slug);
  if(!category)return <PageWrap title="Category not found">
    <PageHero kicker="OUR PRODUCTS" title="CATEGORY NOT" emphasis="FOUND." description="Explore all available enquiry categories."/>
    <section className="detail-section"><Link className="btn btn-gold" to="/products">ALL CATEGORIES <ArrowUpRight size={18}/></Link></section>
  </PageWrap>;
  const visual=partVisuals[category.id];
  return <PageWrap title={category.title}>
    <PageHero kicker={`COMPONENT CATEGORY / ${category.num}`} title={category.short.toUpperCase()} emphasis="COMPONENTS." description={category.description}/>
    <section className="detail-section">
      <div className="detail-overview">
        <div>
          <span className="eyebrow gold">THE RIGHT PART MATTERS</span>
          <h2>FIND THE<br/><em>RIGHT FIT.</em></h2>
          <p>Send your vehicle make, model, production year and OEM or aftermarket part number. Our team can discuss availability, compatibility, pricing and sourcing options.</p>
          <div className="detail-actions">
            <a className="btn btn-gold" target="_blank" rel="noopener noreferrer" href={whatsapp(`Hello Automic Lanka, please quote ${category.title}. My vehicle make/model/year: . Part number: .`)}>ASK ABOUT THIS CATEGORY <ArrowUpRight size={17}/></a>
            <Link to="/imports" className="btn btn-outline">SPECIAL ORDER <ArrowUpRight size={17}/></Link>
          </div>
        </div>
        <div className="detail-art detail-art--category"><CategoryMedia categoryId={category.id} title={category.title}/><span>{category.num} / {category.title.toUpperCase()}</span></div>
      </div>
      <div className="detail-heading"><span className="eyebrow gold">EXPLORE PARTS</span><h2>COMPONENT <em>TYPES.</em></h2><p className="component-section-intro">Browse sample spare-part types below. Select any item to request availability and compatibility for your vehicle.</p></div>
      <div className="component-grid component-product-grid">
        {category.items.map((item,i)=><ComponentCard key={item} name={item} categoryId={category.id} categoryTitle={category.title} index={i}/>)}
      </div>
      <p className="detail-fineprint">Images are illustrative reference photographs, not confirmed Automic Lanka inventory or guaranteed fitment. Supplier-image reuse needs approval before public launch. {visual?.source&&<a href={visual.source} target="_blank" rel="noopener noreferrer">General category image source</a>}</p>
      <div className="detail-bottom"><Link to="/products">← ALL CATEGORIES</Link><Link to="/contact">CONTACT OUR TEAM <ArrowUpRight size={17}/></Link></div>
    </section>
  </PageWrap>;
}
