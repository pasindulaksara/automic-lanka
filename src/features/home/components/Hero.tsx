import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDown, ChevronLeft, ChevronRight, Pause, Play, Gauge, Settings2 } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { heroVehicles } from '../data/heroVehicles';
import VehicleLogo from '@/components/ui/VehicleLogo';

export default function Hero(){
 const section=useRef<HTMLElement>(null);
 const [active,setActive]=useState(0);
 const [paused,setPaused]=useState(false);
 const [failed,setFailed]=useState<string[]>([]);
 const reduce=useReducedMotion();
 const slide=heroVehicles[active];
 const change=(direction:number)=>setActive(prev=>(prev+direction+heroVehicles.length)%heroVehicles.length);

 useEffect(()=>{
  if(paused||reduce)return;
  const timer=window.setInterval(()=>change(1),6500);
  return ()=>window.clearInterval(timer);
 },[paused,reduce]);

 useGSAP(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  gsap.fromTo('.hero-image',{scale:1.05},{scale:1,ease:'none',scrollTrigger:{trigger:section.current,start:'top top',end:'bottom top',scrub:1}});
 },{scope:section});

 return <section ref={section} className="hero hero--story" aria-label="Automic Lanka vehicle and spare-parts story">
  <div className="hero-image hero-image--story" aria-hidden="true">
   <AnimatePresence initial={false}>
    <motion.div key={slide.make} className="story-hero-slide"
      initial={reduce?false:{opacity:0,scale:1.08,filter:'brightness(.6)'}}
      animate={{opacity:1,scale:1,filter:'brightness(1)'}}
      exit={{opacity:0,scale:1.015}}
      transition={{duration:reduce?0:1.15,ease:[.22,1,.36,1]}}>
     {failed.includes(slide.make)?
      <div className="story-photo-fallback"><img src="/assets/european-fleet.webp" alt=""/><span>{slide.make}</span></div>:
      <img src={slide.image} alt="" style={{objectPosition:slide.position}} onError={()=>setFailed(prev=>prev.includes(slide.make)?prev:[...prev,slide.make])}/>}
    </motion.div>
   </AnimatePresence>
   <div className="story-hero-shade"/>
  </div>

  <div className="hero-story-shell">
   <div className="story-copy" aria-live="polite" aria-atomic="true">
    <AnimatePresence mode="wait" initial={false}>
     <motion.div key={slide.make} initial={reduce?false:{opacity:0,y:35}} animate={{opacity:1,y:0}} exit={reduce?undefined:{opacity:0,y:-24}} transition={{duration:reduce?0:.56,ease:[.22,1,.36,1]}}>
      <span className="story-kicker"><span className="story-kicker-line"/> AUTOMIC LANKA <span className="story-kicker-divider">/</span> {slide.kicker}</span>
      <h1 className="story-headline">{slide.lines.map((line,index)=><span key={line} className={index===slide.highlight?'story-headline-accent':''}>{line}</span>)}</h1>
      <p className="story-description">{slide.description}</p>
      <div className="story-actions"><Link className="story-primary" to="/products">EXPLORE SPARE PARTS <ArrowUpRight size={18}/></Link><Link className="story-secondary" to="/imports">SOURCE A PART <ArrowUpRight size={18}/></Link></div>
     </motion.div>
    </AnimatePresence>
   </div>
   <div className="story-marque-panel">
    <span className="story-panel-overline">FEATURED EUROPEAN MARQUE</span>
    <div className="story-marque-name"><VehicleLogo name={slide.make}/><div><strong>{slide.make}</strong><span>{slide.model}</span></div></div>
    <div className="story-panel-rule"/>
    <div className="story-panel-features"><span><Gauge size={16}/> PERFORMANCE</span><span><Settings2 size={16}/> COMPONENTS</span></div>
    <p>{slide.note}</p>
   </div>
  </div>

  <div className="story-navigation">
   <div className="story-slide-count"><strong>{String(active+1).padStart(2,'0')}</strong><span>/ {String(heroVehicles.length).padStart(2,'0')}</span></div>
   <div className="story-progress" role="group" aria-label="Choose a vehicle story">{heroVehicles.map((s,i)=><button key={s.make} type="button" onClick={()=>{setPaused(true);setActive(i)}} className={i===active?'active':''} aria-label={`Show ${s.make} story`} aria-pressed={i===active}><span/></button>)}</div>
   <div className="story-slide-controls">
    <button type="button" aria-label="Previous vehicle story" onClick={()=>{setPaused(true);change(-1)}}><ChevronLeft size={21}/></button>
    <button type="button" aria-label={paused?'Play slideshow':'Pause slideshow'} onClick={()=>setPaused(p=>!p)}>{paused?<Play size={18}/>:<Pause size={18}/>}</button>
    <button type="button" aria-label="Next vehicle story" onClick={()=>{setPaused(true);change(1)}}><ChevronRight size={21}/></button>
   </div>
  </div>
  <div className="story-scroll-hint"><span>DISCOVER THE AUTOMIC EXPERIENCE</span><a href="#european-icons">SCROLL TO EXPLORE <ArrowDown size={15}/></a></div>
 </section>;
}
