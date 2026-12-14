import {Link,useParams} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import {whatsapp} from '@/data/site';
import PageHero from '@/components/ui/PageHero';
import PageWrap from '@/components/ui/PageWrap';
import SupplierLogo from '../components/SupplierLogo';
import {partners} from '../partners';
export default function PartnerDetailPage(){
 const {slug}=useParams();const partner=partners.find(p=>p.slug===slug);
 if(!partner)return <PageWrap title="Supplier not found"><PageHero kicker="OUR NETWORK" title="SUPPLIER NOT" emphasis="FOUND." description="Explore our supplier brands."/><section className="detail-section"><Link className="btn btn-gold" to="/partners">ALL SUPPLIERS <ArrowUpRight size={18}/></Link></section></PageWrap>;
 return <PageWrap title={partner.name}>
  <PageHero kicker="BRAND / SUPPLIER PROFILE" title={partner.name} emphasis="AUTO PARTS." description={partner.summary}/>
  <section className="detail-section"><div className="detail-overview">
    <div><span className="eyebrow gold">OUR AFTERMARKET NETWORK</span><h2>QUALITY.<br/><em>COMPATIBILITY.</em></h2><p>{partner.summary}</p><p>{partner.detail}</p>
    <div className="detail-actions"><a className="btn btn-gold" target="_blank" rel="noreferrer" href={whatsapp(`Hello Automic Lanka, I would like to enquire about ${partner.name} spare parts. Vehicle and part details: `)}>ENQUIRE ABOUT {partner.name} <ArrowUpRight size={17}/></a></div></div>
    <div className="supplier-feature"><span>FEATURED ON AUTOMIC LANKA'S COMPANY CARD</span><SupplierLogo slug={partner.slug as 'frey'|'raceorly'|'vika'}/><small>{partner.subtitle}</small></div>
   </div><div className="detail-bottom"><Link to="/partners">← BACK TO SUPPLIERS</Link><Link to="/contact">CONTACT US <ArrowUpRight size={17}/></Link></div>
  </section></PageWrap>;
}
