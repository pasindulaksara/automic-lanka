import { useState } from 'react';

type Supplier = 'frey'|'raceorly'|'vika';
type Props={slug:Supplier};
const supplierAssets:Record<Supplier,{name:string;image:string;site:string}>={
 frey:{name:'FREY',image:'https://s3-eu-west-1.amazonaws.com/tpd/logos/6278c5e29c36a16dd3a56374/0x0.png',site:'https://www.freyautoparts.com/'},
 raceorly:{name:'RACEORLY',image:'https://ueeshop.ly200-cdn.com/u_file/UPBB/UPBB367/2403/04/photo/20240304164906.jpg',site:'https://raceorly.com/'},
 vika:{name:'VIKA',image:'https://www.tantivy.com/upload/images/20230109/a306449a72034801bb5d49169c3b84d0.png',site:'https://www.tantivy.com/'}
};
/** Supplier marks sourced from manufacturer-affiliated sites, not Wikipedia.
 * External loading may be restricted: render brand wordmark if blocked.
 * A client-approved original logo file should replace each remote source before launch.
 */
export default function SupplierLogo({slug}:Props){
 const supplier=supplierAssets[slug];
 const [failed,setFailed]=useState(false);
 return <span className={`supplier-logo supplier-logo--${slug} supplier-logo--official`} title={supplier.name}>
   {!failed?<img src={supplier.image} alt={`${supplier.name} supplier logo`} loading="lazy" onError={()=>setFailed(true)}/>:<strong>{supplier.name}</strong>}
 </span>;
}
