import {Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import PageWrap from '@/components/ui/PageWrap';
import SupplierLogo from '../components/SupplierLogo';
import {partners} from '../partners';
export default function PartnersPage(){return <PageWrap title="Partners & Distributors">
 <PageHero kicker="SUPPLIER BRANDS / THE AUTOMIC NETWORK" title="QUALITY HAS" emphasis="A NAME." description="Meet the aftermarket brands featured on Automic Lanka's printed company card."/>
 <section className="partners-page">
  <div className="partners-heading"><span className="eyebrow gold">OUR FEATURED DISTRIBUTOR BRANDS</span><h2>THE PEOPLE<br/><em>BEHIND THE PARTS.</em></h2></div>
  <div className="partner-grid">{partners.map((p,i)=><Link className="partner-box partner-box--logo" to={`/partners/${p.slug}`} key={p.slug}>
   <span>{String(i+1).padStart(2,'0')} / SUPPLIER PROFILE</span>
   <SupplierLogo slug={p.slug as 'frey'|'raceorly'|'vika'}/>
   <h3>{p.name}</h3><strong>{p.type}</strong>
   <div className="partner-bottom">EXPLORE BRAND <ArrowUpRight size={17}/></div>
  </Link>)}</div>
  <p className="verification-note">Logos were cropped from the business card supplied by Automic Lanka. The card states “Authorized Distributorships”; current formal authorization and certification scope should be verified before launch.</p>
  <div className="partner-bottom-cta"><div><h2>FIND YOUR<br/><em>RIGHT FIT.</em></h2><p>Ask about brand availability, compatibility and special orders.</p></div><Link className="btn btn-gold" to="/contact">ENQUIRE NOW <ArrowUpRight size={18}/></Link></div>
 </section></PageWrap>}
