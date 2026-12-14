import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowUpRight, MousePointerClick } from 'lucide-react';
import { asset, makes } from '@/data/site';
import VehicleLogo from '@/components/ui/VehicleLogo';
import Reveal from '@/components/ui/Reveal';
const featured=makes.filter(m=>m!=='Other make — enquire');
interface Props {onMakeSelect?:(make:string)=>void; selectedMake?:string}
export default function BrandFleet({onMakeSelect,selectedMake}:Props){
 const [index,setIndex]=useState(0);
 const [activeMake,setActiveMake]=useState(featured[0]);
 const [autoPlay,setAutoPlay]=useState(true);
 const trackRef=useRef<HTMLDivElement>(null);
 const count=featured.length;
 const move=(by:number)=>{setIndex(i=>(i+by+count)%count);setAutoPlay(false)};
 useEffect(()=>{if(!autoPlay)return;const t=window.setInterval(()=>setIndex(i=>(i+1)%count),4200);return()=>window.clearInterval(t)},[autoPlay,count]);
 useEffect(()=>{if(!trackRef.current||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;trackRef.current.animate([{opacity:.55,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:360,easing:'ease-out'})},[index]);
 const visible=Array.from({length:Math.min(4,count)},(_,i)=>featured[(index+i)%count]);
 const pick=(name:string)=>{setActiveMake(name);setAutoPlay(false);onMakeSelect?.(name);};
 return <section id="european-icons" className="fleet-section" aria-label="European vehicle marques">
   <div className="fleet-topline"><span>02 / 05</span><span>ONE DESTINATION. MANY MARQUES.</span></div>
   <Reveal className="fleet-title"><span className="eyebrow gold">EUROPEAN ICONS</span><h2>BUILT TO DRIVE.<br/><span>BUILT TO LAST.</span></h2><p>Choose your vehicle make, then explore the spare-part systems below.</p></Reveal>
   <div className="fleet-canvas"><img src={asset('european-fleet')} loading="lazy" alt="European automotive fleet in a cinematic studio"/><div className="fleet-shade"/><div className="fleet-label"><span>EUROPEAN ENGINEERING</span><strong>ONE TRUSTED SOURCE.</strong></div></div>
   <div className="vehicle-carousel">
    <div className="carousel-heading"><div><span className="eyebrow gold">BROWSE BY VEHICLE MAKE</span><p>Use the arrows to slide. Click a make to explore its parts.</p></div>
     <div className="carousel-controls"><button type="button" onClick={()=>move(-1)} aria-label="Previous vehicle makes"><ChevronLeft/></button><button type="button" onClick={()=>move(1)} aria-label="Next vehicle makes"><ChevronRight/></button></div>
    </div>
    <div ref={trackRef} className="vehicle-carousel-track" aria-live="polite">{visible.map((name,offset)=><button type="button" aria-pressed={(selectedMake||activeMake)===name} className={'vehicle-carousel-card '+((selectedMake||activeMake)===name?'vehicle-carousel-card--selected':'')} key={name} onClick={()=>pick(name)}>
     <span className="vehicle-carousel-num">{String(featured.indexOf(name)+1).padStart(2,'0')}</span><VehicleLogo name={name}/><span className="vehicle-carousel-name">{name}</span><MousePointerClick size={17}/>
    </button>)}</div>
    <div className="carousel-progress" role="group" aria-label="Select slide">{featured.map((name,i)=><button type="button" aria-label={`Show ${name}`} aria-pressed={i===index} className={index===i?'active':''} key={name} onClick={()=>{setIndex(i);setAutoPlay(false)}}/>)}</div>
    <div className="vehicle-selection"><span>SELECTED MAKE</span><VehicleLogo name={selectedMake||activeMake}/><strong>{selectedMake||activeMake}</strong><Link to={`/products?make=${encodeURIComponent(selectedMake||activeMake)}`}>VIEW PARTS & ENQUIRE <ArrowUpRight size={16}/></Link></div>
   </div>
   <div className="fleet-note"><span>OTHER MAKE? ASK US ABOUT SOURCING.</span><Link to="/contact">REQUEST A PART <ArrowUpRight size={17}/></Link></div>
 </section>;
}
