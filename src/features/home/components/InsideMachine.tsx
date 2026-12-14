import { useRef } from 'react';
import { asset } from '@/data/site';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Reveal from '@/components/ui/Reveal';
import ArrowLink from '@/components/ui/ArrowLink';

export default function InsideMachine(){const ref=useRef<HTMLElement>(null);useGSAP(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;gsap.fromTo('.engine-photo',{scale:1.09},{scale:1,scrollTrigger:{trigger:ref.current,start:'top bottom',end:'bottom top',scrub:true}})}, {scope:ref});return <section className="engine-section" ref={ref}><div className="engine-photo-wrap"><img src={asset('engine-reveal')} className="engine-photo" loading="lazy" alt="Mercedes-inspired vehicle front and revealed engine components"/></div><div className="engine-text"><span className="index-label">03 / 05 — INSIDE THE MACHINE</span><span className="eyebrow gold">EVERY COMPONENT MATTERS</span><h2>WHAT'S<br/>UNDER THE<br/><em>SURFACE.</em></h2><p>Power. Precision. Reliability. The smallest component can make the biggest difference on the road.</p><div className="rule"/><span className="engine-minor">ENGINE COMPONENTS / COOLING / ELECTRICAL / MORE</span><ArrowLink to="/products">DISCOVER OUR RANGE</ArrowLink></div></section>}
