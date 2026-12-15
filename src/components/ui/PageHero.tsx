import { motion, useReducedMotion } from 'motion/react';
export default function PageHero({kicker,title,emphasis,description}:{kicker:string;title:string;emphasis:string;description:string}){
 const reduce=useReducedMotion();
 return <section className="page-hero page-hero--premium">
  <motion.span className="eyebrow gold" initial={reduce?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.4}}>{kicker}</motion.span>
  <motion.h1 initial={reduce?false:{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.6,delay:.05,ease:[.22,1,.36,1]}}>{title}<br/><em>{emphasis}</em></motion.h1>
  <motion.p initial={reduce?false:{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{duration:.55,delay:.16}}>{description}</motion.p>
  <div className="page-hero-watermark" aria-hidden="true">AL.</div>
 </section>;
}