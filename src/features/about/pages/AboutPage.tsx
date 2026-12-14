import {Link} from 'react-router-dom';
import {ArrowUpRight,MapPin,PackageSearch,Handshake,ShieldCheck} from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import PageWrap from '@/components/ui/PageWrap';
import PartnerTeaser from '@/features/home/components/PartnerTeaser';
export default function AboutPage(){return <PageWrap title="About Us">
 <PageHero kicker="WHO WE ARE / MAHARAGAMA, SRI LANKA" title="DRIVEN BY" emphasis="PURPOSE." description="An automotive spare-parts specialist focused on sourcing the right components, for the right vehicle."/>
 <section className="about-split about-split--real">
 <div className="about-identity">
  <span className="eyebrow gold">MEET AUTOMIC LANKA</span>
  <img src="/assets/automic-logo.webp" alt="Automic Lanka company crest"/>
  <strong>DRIVEN BY QUALITY.<br/>POWERED BY VALUE.</strong>
  <span><MapPin size={17}/> 194B, High Level Road, Maharagama</span>
 </div>
 <div className="about-text"><span className="eyebrow gold">THE PEOPLE BEHIND THE PARTS</span><h2>MORE THAN<br/><em>SPARE PARTS.</em></h2>
  <p>Automic Lanka supplies aftermarket automotive components with a focus on European vehicle marques. We also welcome enquiries for other vehicle makes and special import requests.</p>
  <p>From filters and cooling components to steering, electrical and engine parts, the team helps customers identify what they need before discussing availability, pricing and sourcing.</p>
  <div className="about-stat"><strong>2019</strong><span>YEAR SHOWN ON THE AUTOMIC LANKA CREST</span></div>
  <Link className="btn btn-gold" to="/contact">TALK TO OUR TEAM <ArrowUpRight size={17}/></Link>
 </div></section>
 <section className="values"><div><span className="eyebrow gold">OUR APPROACH</span><h2>BUILT FOR<br/><em>YOUR JOURNEY.</em></h2></div><div className="value-list">
  <article><PackageSearch/><span>01</span><h3>FIND THE RIGHT PART</h3><p>Tell us your model, year, VIN or part number to help narrow the match.</p></article>
  <article><ShieldCheck/><span>02</span><h3>CHECK FITMENT FIRST</h3><p>Confirm compatibility, condition and any warranty terms before buying.</p></article>
  <article><Handshake/><span>03</span><h3>SOURCE ON REQUEST</h3><p>Ask us about parts not shown in the catalogue, including non-European makes.</p></article>
 </div></section><PartnerTeaser/></PageWrap>}
