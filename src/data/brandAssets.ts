/** Vehicle logos are manufacturer-owned marks used only to identify makes. */
export const carBrandMarks:Record<string,string>={
 'Mercedes-Benz':'mercedes-benz','BMW':'bmw','Audi':'audi','Land Rover':'land-rover','MINI':'mini','Porsche':'porsche','Volkswagen':'volkswagen','Volvo':'volvo','Jaguar':'jaguar'
};
/** Manufacturer-published public brand sources where identifiable.
 * Other marks remain local third-party reference vectors pending client-approved files.
 * Publication rights must be checked before commercial launch.
 */
const manufacturerPublished:Record<string,string>={
 'Audi':'https://static.audi.com/assets/images/frontend/rings18-2GJCA2FU.svg',
 'Porsche':'https://raw.githubusercontent.com/porsche-design-system/porsche-design-system/main/packages/assets/projects/crest/src/porsche-crest@2x.webp',
 'Volvo':'https://www.volvocars.com/static/shared/images/volvo-spread-wordmark.svg'
};
export function vehicleLogo(name:string):string|null {
 const slug=carBrandMarks[name];
 return manufacturerPublished[name]??(slug?`/assets/vehicle-logos/${slug}.svg`:null);
}
export type PartPhoto={src:string;source:string;label:string};
export const partPhotography:Record<string,PartPhoto>={
 engine:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Car%20engine%2001.jpg?width=900",source:"https://commons.wikimedia.org/wiki/File:Car_engine_01.jpg",label:"Automotive engine"},
 cooling:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Automobile%20radiator.jpg?width=900",source:"https://commons.wikimedia.org/wiki/File:Automobile_radiator.jpg",label:"Automotive radiator"},
 electrical:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Car%20headlamp.JPG?width=900",source:"https://commons.wikimedia.org/wiki/File:Car_headlamp.JPG",label:"Automotive headlamp"},
 steering:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Power%20steering%20rack.jpg?width=900",source:"https://commons.wikimedia.org/wiki/File:Power_steering_rack.jpg",label:"Power steering rack"},
 maintenance:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Engine%20oil%20filter.JPG?width=900",source:"https://commons.wikimedia.org/wiki/File:Engine_oil_filter.JPG",label:"Engine oil filter"},
 suspension:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Shock%20absorber.png?width=900",source:"https://commons.wikimedia.org/wiki/File:Shock_absorber.png",label:"Shock absorber"},
 braking:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Disc%20brake%20car.jpg?width=900",source:"https://commons.wikimedia.org/wiki/File:Disc_brake_car.jpg",label:"Automotive disc brake"},
 special:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Car%20Parts%20(16258509441).jpg?width=900",source:"https://commons.wikimedia.org/wiki/File:Car_Parts_(16258509441).jpg",label:"Automotive spare parts"}
};
export function categoryPhoto(id:string):PartPhoto {return partPhotography[id]??partPhotography.special}
