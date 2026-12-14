import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function MotionInit(){const location=useLocation();useGSAP(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const ctx=gsap.utils.toArray<HTMLElement>('.reveal');ctx.forEach(el=>{gsap.fromTo(el,{y:42,opacity:0},{y:0,opacity:1,duration:1.05,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 86%',once:true}})});gsap.utils.toArray<HTMLElement>('.product-card, .partner-box, .value-list article, .contact-method, .component-grid > a, .imports-steps > div').forEach((el,i)=>{gsap.fromTo(el,{autoAlpha:0,y:38},{autoAlpha:1,y:0,duration:.65,delay:(i%4)*.055,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 95%',once:true}})});},[location.pathname]);return null}
