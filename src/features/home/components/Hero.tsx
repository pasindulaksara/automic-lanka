import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { makes } from '@/data/site';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Reveal from '@/components/ui/Reveal';
import ArrowLink from '@/components/ui/ArrowLink';

export default function Hero(){const hero=useRef<HTMLElement>(null);useGSAP(()=>{const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduce)return;gsap.fromTo('.hero-image',{scale:1.13},{scale:1,ease:'none',scrollTrigger:{trigger:hero.current,start:'top top',end:'bottom top',scrub:true}});gsap.to('.hero-content',{y:-90,opacity:.16,scrollTrigger:{trigger:hero.current,start:'top top',end:'bottom top',scrub:true}});gsap.from('.hero-content > *',{opacity:0,y:48,stagger:.13,duration:1.05,ease:'power3.out',delay:.2});}, {scope:hero});return <section className="hero" ref={hero}><div className="hero-image" role="img" aria-label="Black Mercedes-AMG illuminated inside a dark automotive studio"/><div className="hero-grain"/><div className="hero-content"><span className="overline hero-overline"><span className="live-dot"/> SRI LANKA'S EUROPEAN PARTS SPECIALIST</span><h1>THE PARTS<br/>BEHIND <em>THE</em><br/><span>PERFORMANCE.</span></h1><p>European spare-parts specialists, with sourcing enquiries welcome for other vehicle makes too. Tell us what you need.</p><div className="hero-buttons"><Link className="btn btn-gold" to="/products">EXPLORE OUR PARTS <ArrowUpRight size={19}/></Link><Link className="btn btn-glass" to="/contact">REQUEST A QUOTE <ArrowUpRight size={19}/></Link></div></div><div className="hero-bottom"><span>01 / 05 — THE AWAKENING</span><a href="#european-icons">SCROLL TO EXPLORE <ArrowDown size={15}/></a><span>AUTOMIC LANKA / EST. 2019</span></div><div className="hero-stroke">AL.</div></section>}
