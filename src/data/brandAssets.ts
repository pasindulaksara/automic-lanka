/** Visual identifiers only; car makers do not endorse Automic Lanka.
 * SVG marks are served from a Wikimedia-sourced open car-logo collection.
 * Vehicle logo trademarks belong to their respective manufacturers.
 */
export const carBrandMarks: Record<string,string> = {
  'Mercedes-Benz':'mercedes-benz',
  'BMW':'bmw',
  'Audi':'audi',
  'Land Rover':'land-rover',
  'MINI':'mini',
  'Porsche':'porsche',
  'Volkswagen':'volkswagen',
  'Volvo':'volvo',
  'Jaguar':'jaguar'
};
export function vehicleLogo(name:string):string|null {
 const slug=carBrandMarks[name];
 return slug? `https://raw.githubusercontent.com/diegojasso/car-logos-SVG/main/logos/${slug}.svg`:null;
}
export type PartPhoto = { src:string; source:string; label:string };
const commons=(name:string)=>`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(name)}?width=900`;
const source=(name:string)=>`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(name.replace(/ /g,'_'))}`;
/** Commons reference photographs: not specific to Automic Lanka inventory or fitment. */
export const partPhotography: Record<string,PartPhoto> = {
 engine:{src:commons('Engine parts.jpg'),source:source('Engine parts.jpg'),label:'Engine components'},
 cooling:{src:commons('Automobile radiator.jpg'),source:source('Automobile radiator.jpg'),label:'Automotive radiator'},
 electrical:{src:commons('Car headlamp.JPG'),source:source('Car headlamp.JPG'),label:'Automotive headlamp'},
 steering:{src:commons('Power steering rack.jpg'),source:source('Power steering rack.jpg'),label:'Steering rack'},
 maintenance:{src:commons('Engine oil filter.JPG'),source:source('Engine oil filter.JPG'),label:'Engine oil filter'},
 suspension:{src:commons('Amortiguador Corven Renault Clio - (1).jpg'),source:source('Amortiguador Corven Renault Clio - (1).jpg'),label:'Suspension shock absorber'},
 braking:{src:commons('Disc brakes.jpg'),source:source('Disc brakes.jpg'),label:'Automotive disc brake'},
 special:{src:commons('Vehicle parts displayed.jpg'),source:source('Vehicle parts displayed.jpg'),label:'Assorted automotive parts'}
};
export function categoryPhoto(id:string):PartPhoto { return partPhotography[id]??partPhotography.special; }
