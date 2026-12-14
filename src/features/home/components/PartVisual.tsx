import { useEffect, useState } from 'react';
import { Cog, Disc3, Gauge, PackageSearch, Wrench, Wind } from 'lucide-react';
import { partVisuals } from '@/data/partVisuals';
const icons = {engine:Cog,cooling:Wind,electrical:Gauge,steering:Gauge,maintenance:Wrench,suspension:Wrench,braking:Disc3,special:PackageSearch};
type Props={categoryId:string;title:string};
export default function PartVisual({categoryId,title}:Props){
 const item=partVisuals[categoryId]??partVisuals.special;
 const [failed,setFailed]=useState(false);
 useEffect(()=>setFailed(false),[categoryId]);
 const Icon=icons[categoryId as keyof typeof icons]??Cog;
 return <div key={categoryId} className="component-visual" aria-label={title}>
  {item.src&&!failed?<img className="component-visual-photo" src={item.src} alt={item.label} loading="lazy" onError={()=>setFailed(true)}/>:<div className="component-visual-fallback"><Icon size={128} strokeWidth={.8}/><span>{title}</span></div>}
  <span className="component-visual-label">{item.kind==='manufacturer'&&!failed&&item.src?'MANUFACTURER REFERENCE PHOTO':'COMPONENT CATEGORY / ILLUSTRATION'}</span>
 </div>;
}
