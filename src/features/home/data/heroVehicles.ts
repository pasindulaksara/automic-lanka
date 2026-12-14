/** Concept hero visuals; Commons photographs need author/license attribution before public release. */
const commons=(filename:string)=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(filename)+'?width=1600';
export const heroVehicles=[
 {make:'Mercedes-Benz',model:'AMG — The Awakening',image:'/assets/hero-mercedes.webp',position:'60% center'},
 {make:'BMW',model:'M4 Coupe',image:commons('2017 BMW M4 Coupé Front.jpg'),position:'55% center'},
 {make:'Audi',model:'RS6 Avant',image:commons('2019 Audi RS6 Avant 4.0 Front.jpg'),position:'center'},
 {make:'Porsche',model:'911 Carrera S',image:commons('2020 Porsche 911 Carrera S (1).jpg'),position:'center'},
 {make:'Land Rover',model:'Defender 110',image:commons('Land Rover DEFENDER 110 V8 (L663) front.jpg'),position:'center'},
 {make:'MINI',model:'Cooper',image:commons('2021 Mini Cooper Classic Automatic 1.5 Front.jpg'),position:'center'}
] as const;