import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
type Props={children:ReactNode;className?:string;delay?:number};
export default function SectionReveal({children,className='',delay=0}:Props){
 const reduce=useReducedMotion();
 return <motion.div className={className} initial={reduce?false:{opacity:0,y:24}} whileInView={reduce?undefined:{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.55,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>;
}