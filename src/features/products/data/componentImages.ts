/** Product photography used for category enquiry cards.
 * These are reference illustrations, not Automic Lanka inventory.
 * Wikimedia entries have per-file attribution on the category page.
 */
export type ComponentImage = {
  src: string;
  alt: string;
  source: string;
  author?: string;
  license?: string;
  representative?: boolean;
};
const commons=(file:string)=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(file)+'?width=850';
const page=(file:string)=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file.replace(/ /g,'_'));
export const componentImages:Record<string,ComponentImage>={
 'braking:Brake pads':{src:commons('New brake pads (372366587).jpg'),alt:'Photograph of replacement brake pads',source:page('New brake pads (372366587).jpg'),author:'William J Sisti',license:'CC BY-SA 2.0'},
 'braking:Brake discs':{src:commons('Disc brakes.jpg'),alt:'Automotive brake disc and rotor on vehicle',source:page('Disc brakes.jpg'),author:'Envy fstop',license:'CC BY-SA 4.0'},
 'braking:Calipers':{src:commons('Brake calipers.jpg'),alt:'Two automotive brake calipers on a rotor',source:page('Brake calipers.jpg'),author:'Alison Cassidy',license:'CC BY-SA 3.0'}
};
export function getComponentImage(categoryId:string,partName:string):ComponentImage|undefined{
 return componentImages[categoryId+':'+partName];
}
