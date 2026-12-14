import ArrowLink from '@/components/ui/ArrowLink';
import SupplierLogo from '@/features/partners/components/SupplierLogo';
export default function PartnerTeaser(){
 return <section className="partner-teaser">
 <div><span className="eyebrow gold">OUR SUPPLY NETWORK</span><h2>THE NAME BEHIND<br/><em>THE PART.</em></h2></div>
 <div><div className="supplier-logos">{(['frey','raceorly','vika'] as const).map(name=><SupplierLogo key={name} slug={name}/>)}</div>
 <p>FREY, RACEORLY and VIKA appear under Authorized Distributorships on Automic Lanka's business card. Confirm current authorization with the company.</p>
 <ArrowLink to="/partners">EXPLORE OUR PARTNERS</ArrowLink></div></section>
}
