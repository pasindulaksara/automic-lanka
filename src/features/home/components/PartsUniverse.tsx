import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus } from 'lucide-react';
import { categories } from '@/data/site';
import PartVisual from './PartVisual';

interface Props { selectedMake?:string }
export default function PartsUniverse({selectedMake=''}:Props){
 const [selected,setSelected]=useState(0);
 const c=categories[selected];
 return <section id="parts-universe" className="universe-section">
  <div className="section-heading-row"><div><span className="eyebrow gold">04 / 05 — THE PARTS UNIVERSE</span><h2>EVERY SYSTEM.<br/><em>EVERY DETAIL.</em></h2></div><p>Choose a system. The component visual changes to match your selection. Enquire with your exact vehicle details for fitment.</p></div>
  <div className="universe-layout">
   <div className="universe-image universe-image--interactive"><PartVisual categoryId={c.id} title={c.title}/><span className="visual-tag top-tag">AUTOMOTIVE COMPONENTS / {c.num}</span><span className="visual-tag bottom-tag">{selectedMake?selectedMake.toUpperCase()+' / ':''}SELECT A SYSTEM TO EXPLORE</span></div>
   <div className="parts-panel"><span className="parts-panel-heading">EXPLORE BY SYSTEM <span>08 CATEGORIES</span></span>
    <div className="parts-tabs">{categories.map((item,i)=><button type="button" aria-pressed={selected===i} key={item.id} className={'part-tab '+(selected===i?'part-tab--active':'')} onClick={()=>setSelected(i)}><span className="part-num">{item.num}</span><span>{item.short}</span><Plus size={17}/></button>)}</div>
    <div className="part-detail" aria-live="polite" key={c.id}><span>{c.num} / COMPONENT GROUP{selectedMake?' / '+selectedMake:''}</span><h3>{c.title}</h3><p>{c.description}</p>
      <Link to={`/products/${c.id}`}>EXPLORE {c.short.toUpperCase()} <ArrowUpRight size={17}/></Link>
    </div>
   </div>
  </div>
  <p className="universe-disclaimer">Images illustrate component types from supplier sites where available. They do not confirm current Automic Lanka stock, compatibility, or manufacturer endorsement.</p>
 </section>
}
