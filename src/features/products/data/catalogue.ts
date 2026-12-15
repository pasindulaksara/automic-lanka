import { categories } from '@/data/site';

/**
 * Demo catalogue records, NOT confirmed stock.
 * IDs are internal preview references — never OEM or supplier part numbers.
 * Replace with authenticated client inventory once supplied.
 */
export interface CatalogueProduct {
 id:string;
 categoryId:string;
 partType:string;
 title:string;
 ref:string;
 variant:number;
 description:string;
 specification:string;
 manufacturer:string;
 oemNumber:string;
 compatibility:string;
 availability:string;
 price:string;
 image?:{src:string;alt:string;source:string;credit?:string};
}

const slug=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const img=(file:string)=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(file)+'?width=900';
const src=(file:string)=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file.replace(/ /g,'_'));

/** Illustration only: show distinct reference photos where properly sourced.
 * Missing product images remain intentionally empty for client-supplied originals.
 */
const referenceImages:Record<string,{src:string;alt:string;source:string;credit?:string}>={
 'braking:Brake pads':{src:img('New brake pads (372366587).jpg'),alt:'Reference picture of brake pads',source:src('New brake pads (372366587).jpg'),credit:'William J Sisti'},
 'braking:Brake discs':{src:img('Disc brakes.jpg'),alt:'Reference picture of automotive brake disc',source:src('Disc brakes.jpg'),credit:'Envy fstop'},
 'braking:Calipers':{src:img('Brake calipers.jpg'),alt:'Reference picture of brake calipers',source:src('Brake calipers.jpg'),credit:'Alison Cassidy'}
};
const codes:Record<string,string>={engine:'ENG',cooling:'CLG',electrical:'ELC',steering:'STR',maintenance:'SRV',suspension:'SUS',braking:'BRK',special:'SPL'};

export const catalogueProducts:CatalogueProduct[]=categories.flatMap(category=>
 category.items.flatMap((partType,typeIndex)=>
  [1,2].map(variant=>{
   const ref=`AL-${codes[category.id]}-${String(typeIndex+1).padStart(2,'0')}-${String(variant).padStart(2,'0')}`;
   const picture=variant===1?referenceImages[`${category.id}:${partType}`]:undefined;
   return {
    id:`${slug(partType)}-${String(variant).padStart(2,'0')}`,
    categoryId:category.id,
    partType,
    title:`${partType} — Option ${String(variant).padStart(2,'0')}`,
    ref,variant,
    description:'Sample enquiry listing. Exact specifications and availability will be completed using confirmed supplier and client information.',
    specification:'Awaiting supplier specification',
    manufacturer:'To be confirmed',
    oemNumber:'To be confirmed',
    compatibility:'Vehicle make, model, year and VIN required',
    availability:'Enquire to confirm',
    price:'Quotation required',
    image:picture
   };
  })
 )
);
export const productsForCategory=(categoryId:string)=>catalogueProducts.filter(p=>p.categoryId===categoryId);
export const productForId=(categoryId:string,id:string)=>catalogueProducts.find(p=>p.categoryId===categoryId&&p.id===id);
export const partTypesForCategory=(categoryId:string)=>categories.find(c=>c.id===categoryId)?.items??[];
