import { useState } from 'react';
import { vehicleLogo } from '@/data/brandAssets';
type Props={name:string;className?:string};
export default function VehicleLogo({name,className=''}:Props){
 const [failed,setFailed]=useState(false);
 const src=vehicleLogo(name);
 return <span className={`vehicle-mark ${className}`} title={name}>
 {src&&!failed?<img loading="lazy" src={src} alt={`${name} vehicle brand logo`} onError={()=>setFailed(true)}/>:<strong>{name}</strong>}
 </span>;
}
