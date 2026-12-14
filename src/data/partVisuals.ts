/**
 * Manufacturer product imagery for category *illustrations*, not Automic Lanka stock.
 * Obtain reproduction approval before publishing commercially.
 */
export type PartVisual = {src:string;label:string;source:string;kind:'manufacturer'|'illustration'};
export const partVisuals:Record<string,PartVisual>={
 engine:{src:'https://raceorly.com/wp-content/uploads/2026/01/Cylinder-Head-Assembly-1.webp',label:'Cylinder head assembly',source:'https://raceorly.com/',kind:'manufacturer'},
 cooling:{src:'https://raceorly.com/wp-content/uploads/2026/01/Cooling-System.webp',label:'Cooling system components',source:'https://raceorly.com/',kind:'manufacturer'},
 electrical:{src:'https://www.tantivy.com/upload/image/20230113/4b928f76c58f4dc498537b4f631218af.jpg',label:'VIKA throttle valve',source:'https://www.tantivy.com/product/stodetail/?cid=58',kind:'manufacturer'},
 steering:{src:'',label:'Steering and handling components',source:'',kind:'illustration'},
 maintenance:{src:'https://raceorly.com/wp-content/uploads/2026/01/Engine-Gasket-Kit.webp',label:'Engine gasket service kit',source:'https://raceorly.com/',kind:'manufacturer'},
 suspension:{src:'https://www.tantivy.com/upload/image/20250416/864f8d907957429e80abfd66943f1db3.jpg',label:'VIKA control arm',source:'https://www.tantivy.com/news/detail/1753.html',kind:'manufacturer'},
 braking:{src:'',label:'Braking-system components',source:'',kind:'illustration'},
 special:{src:'https://raceorly.com/wp-content/uploads/2026/01/Engine-Accessory.webp',label:'Automotive parts for special sourcing',source:'https://raceorly.com/',kind:'manufacturer'}
};
