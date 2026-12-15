import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDown, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { heroVehicles } from '../data/heroVehicles';
import VehicleLogo from '@/components/ui/VehicleLogo';

export default function Hero() {
  const hero = useRef<HTMLElement>(null);
  const [active,setActive] = useState(0);
  const [paused,setPaused] = useState(false);
  const [failed,setFailed] = useState<string[]>([]);
  const change=(step:number)=>setActive(i=>(i+step+heroVehicles.length)%heroVehicles.length);
  useEffect(()=>{
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer=window.setInterval(()=>change(1),6000);
    return ()=>window.clearInterval(timer);
  },[paused]);

  useGSAP(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    gsap.fromTo('.hero-image',{scale:1.035},{scale:1,ease:'none',scrollTrigger:{trigger:hero.current,start:'top top',end:'bottom top',scrub:1}});
    gsap.fromTo('.hero-content',{y:0,opacity:1},{y:-54,opacity:.25,ease:'none',scrollTrigger:{trigger:hero.current,start:'top top',end:'bottom top',scrub:1}});
    gsap.from('.hero-content > *',{opacity:0,y:26,stagger:.12,duration:.85,ease:'power2.out'});
  },{scope:hero});

  const slide=heroVehicles[active];
  return <section ref={hero} className="hero hero--carousel" aria-label="Featured European vehicles">
    <div className="hero-image hero-image--carousel">
      {heroVehicles.map((s,i)=><div className={'hero-slide '+(active===i?'hero-slide--active':'')} key={s.make} aria-hidden={active!==i}>
        {failed.includes(s.make)?<div className="hero-image-unavailable"><VehicleLogo name={s.make}/></div>:<img loading={i===0?'eager':'lazy'} src={s.image} alt="" draggable={false} onError={()=>setFailed(v=>v.includes(s.make)?v:[...v,s.make])} style={{objectPosition:s.position}}/>}
      </div>)}
      <div className="hero-car-overlay"/>
    </div>
    <div className="hero-grain"/>
    <div className="hero-content">
      <span className="overline hero-overline"><span className="live-dot"/> AUTOMIC LANKA / MAHARAGAMA</span>
      <h1>THE RIGHT<br/><span>PART.</span><br/>EVERY DRIVE.</h1>
      <p>Quality spare parts for European vehicles. Available locally or sourced on request — with enquiries welcome for other makes.</p>
      <div className="hero-buttons">
        <Link className="btn btn-gold" to="/products">EXPLORE PARTS <ArrowUpRight size={19}/></Link>
        <Link className="btn btn-glass" to="/imports">SOURCE MY PART <ArrowUpRight size={19}/></Link>
      </div>
    </div>
    <div className="hero-carousel-nav" aria-label="Featured car controls">
      <div className="hero-carousel-current">
        <VehicleLogo name={slide.make}/>
        <div><span>FEATURED VEHICLE / {String(active+1).padStart(2,'0')} OF {String(heroVehicles.length).padStart(2,'0')}</span><strong>{slide.model}</strong></div>
      </div>
      <div className="hero-carousel-buttons">
        <button type="button" onClick={()=>{setPaused(true);change(-1)}} aria-label="Previous car"><ChevronLeft size={20}/></button>
        <button type="button" onClick={()=>setPaused(p=>!p)} aria-label={paused?'Play slideshow':'Pause slideshow'}>{paused?<Play size={17}/>:<Pause size={17}/>}</button>
        <button type="button" onClick={()=>{setPaused(true);change(1)}} aria-label="Next car"><ChevronRight size={20}/></button>
      </div>
      <div className="hero-slide-indicators">{heroVehicles.map((s,i)=><button key={s.make} type="button" aria-label={'Show '+s.make} aria-pressed={i===active} className={i===active?'active':''} onClick={()=>{setActive(i);setPaused(true)}}/>)}</div>
    </div>
    <div className="hero-bottom"><span>01 / 05 — THE AWAKENING</span><a href="#european-icons">SCROLL TO EXPLORE <ArrowDown size={15}/></a><span>DRIVEN BY QUALITY. POWERED BY VALUE.</span></div>
  </section>;
}
