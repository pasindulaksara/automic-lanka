import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { asset, makes } from '@/data/site';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import VehicleLogo from '@/components/ui/VehicleLogo';
import Reveal from '@/components/ui/Reveal';
const featured=makes.filter(m=>m!=='Other make — enquire');
export default function BrandFleet(){
 const sectionRef=useRef<HTMLElement>(null);
 const [index,setIndex]=useState(0);
 const [paused,setPaused]=useState(false);
 const advance=(step:number)=>setIndex(i=>(i+step+featured.length)%featured.length);
 useEffect(()=>{if(paused)return;const timer=window.setInterval(()=>advance(1),4500);return ()=>window.clearInterval(timer)},[paused]);
 useGSAP(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 gsap.fromTo('.fleet-canvas img',{scale:1.08,filter:'brightness(.48)'},{scale:1,filter:'brightness(1)',ease:'none',scrollTrigger:{trigger:sectionRef.current,start:'top 80%',end:'bottom 28%',scrub:1}});
 },{scope:sectionRef});
 const visible=Array.from({length:Math.min(4,featured.length)},(_,i)=>featured[(index+i)%featured.length]);
 return <section ref={sectionRef} id="european-icons" className="fleet-section" aria-label="European vehicle marques">
   <div className="fleet-topline"><span>02 / 05</span><span>ONE DESTINATION. MANY MARQUES.</span></div>
   <Reveal className="fleet-title"><span className="eyebrow gold">EUROPEAN ICONS</span><h2>BUILT TO DRIVE.<br/><span>BUILT TO LAST.</span></h2><p>Find replacement parts for European vehicles — and enquire about other makes, too.</p></Reveal>
   <div className="fleet-canvas"><img src={asset('european-fleet')} loading="lazy" alt="European vehicle collection: Porsche, BMW, Mercedes-Benz, Audi and Land Rover"/><div className="fleet-shade"/><div className="fleet-label"><span>EUROPEAN ENGINEERING</span><strong>ONE TRUSTED SOURCE.</strong></div></div>
   <div className="vehicle-carousel" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocus={()=>setPaused(true)} onBlur={(e)=>{if(!e.currentTarget.contains(e.relatedTarget))setPaused(false)}}>
     <div className="carousel-heading"><div><span className="eyebrow gold">BROWSE BY VEHICLE MAKE</span><p>Explore compatible parts — select your vehicle to enquire.</p></div>
       <div className="carousel-controls"><button type="button" onClick={()=>advance(-1)} aria-label="Previous vehicle makes"><ChevronLeft/></button><button type="button" onClick={()=>advance(1)} aria-label="Next vehicle makes"><ChevronRight/></button></div></div>
     <div className="vehicle-carousel-track" aria-live="polite">
      {visible.map((name,offset)=><Link className="vehicle-carousel-card" key={name} to={`/products?make=${encodeURIComponent(name)}`}><span className="vehicle-carousel-num">{String((index+offset)%featured.length+1).padStart(2,'0')}</span><VehicleLogo name={name}/><span className="vehicle-carousel-name">{name}</span><ArrowUpRight size={17}/></Link>)}
     </div>
     <div className="carousel-progress" role="group" aria-label="Select vehicle make">{featured.map((name,i)=><button type="button" aria-label={`Show ${name}`} aria-pressed={i===index} className={index===i?'active':''} key={name} onClick={()=>setIndex(i)}/>)}</div>
   </div>
   <div className="fleet-note"><span>OTHER MAKE? ASK US ABOUT SOURCING.</span><Link to="/contact">REQUEST A PART <ArrowUpRight size={17}/></Link></div>
 </section>;
}
