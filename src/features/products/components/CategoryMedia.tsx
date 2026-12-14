import { useEffect, useState } from 'react';
import { Activity, Cog, Disc3, Droplets, Gauge, Lightbulb, PackageSearch, Settings2, Wrench } from 'lucide-react';
import { partVisuals } from '@/data/partVisuals';

const categoryIcons = {engine:Cog,cooling:Droplets,electrical:Lightbulb,steering:Gauge,maintenance:Settings2,suspension:Activity,braking:Disc3,special:PackageSearch};
interface Props {categoryId:string; title:string; className?:string}
export default function CategoryMedia({categoryId,title,className=''}:Props){
 const visual=partVisuals[categoryId]??partVisuals.special;
 const [failed,setFailed]=useState(false);
 useEffect(()=>setFailed(false),[categoryId]);
 const Icon=categoryIcons[categoryId as keyof typeof categoryIcons]??Wrench;
 const available=Boolean(visual.src)&&!failed;
 return <div className={`category-media category-media--${categoryId} ${className}`} aria-label={title}>
   {available?<img src={visual.src} alt={`Reference product photograph: ${visual.label}`} loading="lazy" onError={()=>setFailed(true)}/>:<div className="category-media-icon"><Icon strokeWidth={1.05} size={84}/><span>{title}</span></div>}
   <small>{available?'MANUFACTURER REFERENCE PHOTO':'CATEGORY ILLUSTRATION'}</small>
 </div>;
}
