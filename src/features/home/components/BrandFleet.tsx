import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowUpRight, CarFront } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { makes } from '@/data/site';
import VehicleLogo from '@/components/ui/VehicleLogo';
import { categories } from '@/data/site';

const featured=makes.filter(m=>m!=='Other make — enquire');
interface Props{onMakeSelect?:(make:string)=>void;selectedMake?:string}
export default function BrandFleet({onMakeSelect,selectedMake='Mercedes-Benz'}:Props){
 const [index,setIndex]=useState(0);
 const reduce=useReducedMotion();
 const active=selectedMake;
 const shift=(d:number)=>setIndex(i=>(i+d+featured.length)%featured.length);
 const visible=Array.from({length:Math.min(5,featured.length)},(_,i)=>featured[(index+i)%featured.length]);
 const choose=(name:string)=>{onMakeSelect?.(name)};
 return <section id="european-icons" className="fleet-section fleet-section--redesigned">
  <div className="fleet-topline"><span>02 — FIND YOUR MARQUE</span><span>EUROPEAN SPECIALISTS / OTHER MAKES ON REQUEST</span></div>
  <div className="fleet-redesign-heading"><div><span className="eyebrow gold">SELECT YOUR VEHICLE</span><h2>THE CAR YOU DRIVE.<br/><em>THE PARTS YOU NEED.</em></h2></div><p>Explore our vehicle coverage and choose a mechanical system below. Every enquiry is checked against your exact model and part number.</p></div>
  <div className="fleet-redesign-workbench">
   <div className="fleet-redesign-main">
    <div className="fleet-redesign-ambient">EUROPEAN<br/>ENGINEERING</div>
    <div className="fleet-redesign-active">
     <span>YOUR SELECTED MAKE</span>
     <AnimatePresence mode="wait" initial={false}>
      <motion.div key={active} initial={reduce?false:{opacity:0,x:22}} animate={{opacity:1,x:0}} exit={reduce?undefined:{opacity:0,x:-22}} transition={{duration:reduce?0:.35}}>
       <VehicleLogo name={active}/><h3>{active}</h3>
      </motion.div>
     </AnimatePresence>
     <p>Find engine, braking, cooling, suspension and other spare parts for your vehicle.</p>
     <Link to={`/products?make=${encodeURIComponent(active)}`}>BROWSE {active.toUpperCase()} PARTS <ArrowUpRight size={19}/></Link>
    </div>
    <span className="fleet-redesign-corner"><CarFront size={16}/> COMPATIBILITY CONFIRMATION REQUIRED</span>
   </div>
   <div className="fleet-redesign-side">
    <div className="fleet-redesign-side-header"><span>01 / CHOOSE A MARQUE</span><div><button aria-label="Previous vehicle makes" type="button" onClick={()=>shift(-1)}><ChevronLeft/></button><button aria-label="Next vehicle makes" type="button" onClick={()=>shift(1)}><ChevronRight/></button></div></div>
    <div className="fleet-redesign-makes">{visible.map(name=><button key={name} type="button" aria-pressed={active===name} className={active===name?'selected':''} onClick={()=>choose(name)}><VehicleLogo name={name}/><span>{name}</span><ArrowUpRight size={15}/></button>)}</div>
    <div className="fleet-redesign-foot"><span>DON'T SEE YOUR MAKE?</span><Link to="/imports">WE CAN SOURCE ON REQUEST <ArrowUpRight size={16}/></Link></div>
   </div>
  </div>
  <div className="fleet-system-links"><span>POPULAR COMPONENT SYSTEMS</span><div>{categories.slice(0,6).map(c=><Link key={c.id} to={`/products/${c.id}?make=${encodeURIComponent(active)}`}>{c.short}<ArrowUpRight size={14}/></Link>)}</div></div>
 </section>;
}
