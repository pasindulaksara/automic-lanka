import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDown, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { heroVehicles } from '../data/heroVehicles';
import VehicleLogo from '@/components/ui/VehicleLogo';

export default function Hero() {
 const hero=useRef<HTMLElement>(null);
 const [active,setActive]=useState(0),[paused,setPaused]=useState(false),[failed,setFailed]=useState<string[]>([]);
 const change=(step:number)=>setActive(i=>(i+step+heroVehicles.length)%heroVehicles.length);
 useEffect(()=>{if(paused||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const timer=window.setInterval(()=>change(1),5500);return()=>window.clearInterval(timer)},[paused]);
 useGSAP(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  gsap.fromTo('.hero-image',{scale:1.045},{scale:1,ease:'none',scrollTrigger:{trigger:hero.current,start:'top top',end:'bottom top',scrub:true}});
  gsap.fromTo('.hero-content',{y:0,opacity:1},{y:-65,opacity:.28,ease:'none',scrollTrigger:{trigger:hero.current,start:'top top',end:'bottom top',scrub:true}});
  gsap.from('.hero-content > *',{opacity:0,y:30,stagger:.1,duration:.8,ease:'power2.out'});
 },{scope:hero});
 const slide=heroVehicles[active];
 return <section ref={hero} className="hero hero--carousel" aria-label="Featured European vehicles">
  <div className="hero-image hero-image--carousel">
   {heroVehicles.map((s,i)=><div className={'hero-slide '+(active===i?'hero-slide--active':'')} key={s.make} aria-hidden={active!==i}>
    <img loading={i===0?'eager':'lazy'} src={failed.includes(s.make)?'/assets/european-fleet.webp':s.image} alt="" draggable={false} onError={()=>setFailed(xs=>xs.includes(s.make)?xs:[...xs,s.make])} style={{objectPosition:s.position}}/>
   </div>)}<div className="hero-car-overlay"/>
  </div>
  <div className="hero-grain"/>
  <div className="hero-content"><span className="overline hero-overline"><span className="live-dot"/> SRI LANKA'S EUROPEAN PARTS SPECIALIST</span>
   <h1>THE PARTS<br/>BEHIND <em>THE</em><br/><span>PERFORMANCE.</span></h1>
   <p>European automotive spare parts, with sourcing enquiries welcome for other makes. Tell us what you need.</p>
   <div className="hero-buttons"><Link className="btn btn-gold" to="/products">EXPLORE OUR PARTS <ArrowUpRight size={19}/></Link><Link className="btn btn-glass" to="/contact">REQUEST A QUOTE <ArrowUpRight size={19}/></Link></div>
  </div>
  <div className="hero-carousel-nav">
   <div className="hero-carousel-current"><VehicleLogo name={slide.make}/><div><span>FEATURED MARQUE / {String(active+1).padStart(2,'0')} OF {String(heroVehicles.length).padStart(2,'0')}</span><strong>{slide.model}</strong></div></div>
   <div className="hero-carousel-buttons">
    <button type="button" onClick={()=>{setPaused(true);change(-1)}} aria-label="Previous car"><ChevronLeft size={20}/></button>
    <button type="button" onClick={()=>setPaused(p=>!p)} aria-label={paused?'Play slideshow':'Pause slideshow'}>{paused?<Play size={18}/>:<Pause size={18}/>}</button>
    <button type="button" onClick={()=>{setPaused(true);change(1)}} aria-label="Next car"><ChevronRight size={20}/></button>
   </div>
   <div className="hero-slide-indicators">{heroVehicles.map((s,i)=><button type="button" key={s.make} className={active===i?'active':''} onClick={()=>{setPaused(true);setActive(i)}} aria-label={'Show '+s.make} aria-pressed={active===i}/>)}</div>
  </div>
  <div className="hero-bottom"><span>01 / 05 — THE AWAKENING</span><a href="#european-icons">SCROLL TO EXPLORE <ArrowDown size={15}/></a><span>AUTOMIC LANKA / EST. 2019</span></div>
  <div className="hero-stroke">AL.</div>
 </section>;
}