import { useState } from 'react';
import { ArrowUpRight, ImageOff } from 'lucide-react';
import { whatsapp } from '@/data/site';
import { getComponentImage } from '../data/componentImages';
import { partVisuals } from '@/data/partVisuals';

type Props={categoryId:string;categoryTitle:string;name:string;index:number};
export default function ComponentCard({categoryId,categoryTitle,name,index}:Props){
  const exact=getComponentImage(categoryId,name);
  const category=partVisuals[categoryId];
  const picture=exact??(category?.src?{src:category.src,alt:category.label,source:category.source,representative:true}:undefined);
  const [error,setError]=useState(false);
  const message=`Hello Automic Lanka, I would like to enquire about ${name} (${categoryTitle}). Vehicle make/model/year: . VIN or OEM part number: . Please confirm availability, fitment and price.`;
  return <article className="component-product-card">
    <div className="component-product-image">
      {picture&&!error?
        <img src={picture.src} loading="lazy" alt={picture.alt} onError={()=>setError(true)}/>:
        <div className="component-product-fallback"><ImageOff size={34}/><span>PART PHOTO TO BE ADDED</span></div>}
      <span className="component-product-number">{String(index+1).padStart(2,'0')}</span>
    </div>
    <div className="component-product-info">
      <span className="component-product-kicker">PART TYPE / {categoryTitle.toUpperCase()}</span>
      <h3>{name}</h3>
      <p>{exact?'Reference photograph of this component type.':'Category reference image — ask our team about the exact part.'}</p>
      <a className="component-product-link" href={whatsapp(message)} target="_blank" rel="noopener noreferrer">
        REQUEST THIS PART <ArrowUpRight size={17}/>
      </a>
      {picture?.source&&<a className="component-product-credit" href={picture.source} target="_blank" rel="noopener noreferrer">
        IMAGE SOURCE{exact?.author?' · '+exact.author:''}
      </a>}
    </div>
  </article>;
}
