import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT, whatsapp } from '@/data/site';
import PageHero from '@/components/ui/PageHero';
import PageWrap from '@/components/ui/PageWrap';
import ArrowLink from '@/components/ui/ArrowLink';
import Reveal from '@/components/ui/Reveal';
import { partners } from '@/features/partners/partners';

export default function PartnerDetail(){const {pathname}=useLocation();const slug=pathname.split('/')[2];const partner=partners.find(p=>p.slug===slug);if(!partner)return <PageWrap title="Partner not found"><PageHero kicker="OUR NETWORK" title="PARTNER NOT" emphasis="FOUND." description="Explore our featured supplier brands."/><section className="detail-section"><Link className="btn btn-gold" to="/partners">OUR PARTNERS <ArrowUpRight size={18}/></Link></section></PageWrap>;
return <PageWrap title={partner.name}><PageHero kicker="AUTHORIZED DISTRIBUTORSHIPS / COMPANY CARD" title={partner.name} emphasis="PARTS." description={partner.summary}/><section className="detail-section"><div className="detail-overview"><div><span className="eyebrow gold">BRAND PROFILE</span><h2>THE RIGHT<br/><em>SOURCE.</em></h2><p>{partner.summary}</p><p>{partner.detail}</p><div className="detail-actions"><a className="btn btn-gold" href={whatsapp(`Hello Automic Lanka, I would like to enquire about ${partner.name} spare parts. My vehicle details are: `)} target="_blank" rel="noreferrer">ASK ABOUT {partner.name} <ArrowUpRight size={17}/></a></div></div><div className="partner-monogram"><span>FEATURED SUPPLIER / {partner.type}</span><strong>{partner.name}</strong><small>{partner.subtitle}</small></div></div><div className="detail-bottom"><Link to="/partners">← ALL PARTNERS</Link><Link to="/contact">CONTACT AUTOMIC LANKA <ArrowUpRight size={17}/></Link></div></section></PageWrap>}
