/** Vehicle marks belong to their manufacturers; usage identifies compatible makes only. */
export const carBrandMarks: Record<string,string> = {
  'Mercedes-Benz':'mercedes-benz','BMW':'bmw','Audi':'audi','Land Rover':'land-rover','MINI':'mini','Porsche':'porsche','Volkswagen':'volkswagen','Volvo':'volvo','Jaguar':'jaguar'
};
export function vehicleLogo(name:string):string|null {const slug=carBrandMarks[name];return slug?`/assets/vehicle-logos/${slug}.svg`:null}
export type PartPhoto={src:string;source:string;label:string};
export const partPhotography:Record<string,PartPhoto>={
 engine:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Volvo%20B8444S%20Engine%20block%20and%20head%20bare.jpg?width=900",source:"https://commons.wikimedia.org/wiki/File:Volvo_B8444S_Engine_block_and_head_bare.jpg",label:"Engine components"},
 cooling:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Chlodnica.jpg?width=900",source:"https://commons.wikimedia.org/wiki/File:Chlodnica.jpg",label:"Automotive radiator"},
 electrical:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Close-up%20view%20of%20a%20sophisticated%20car%20headlight%20reveals%20intricate%20components%20and%20reflections.jpg?width=900",source:"https://commons.wikimedia.org/wiki/File:Close-up_view_of_a_sophisticated_car_headlight_reveals_intricate_components_and_reflections.jpg",label:"Automotive headlamp"},
 steering:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Power%20steering%20rack.jpg?width=900",source:"https://commons.wikimedia.org/wiki/File:Power_steering_rack.jpg",label:"Steering rack"},
 maintenance:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Engine%20oil%20filter.JPG?width=900",source:"https://commons.wikimedia.org/wiki/File:Engine_oil_filter.JPG",label:"Engine oil filter"},
 suspension:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Shock%20absorber.png?width=900",source:"https://commons.wikimedia.org/wiki/File:Shock_absorber.png",label:"Vehicle shock absorber"},
 braking:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Disc%20brake%20car.jpg?width=900",source:"https://commons.wikimedia.org/wiki/File:Disc_brake_car.jpg",label:"Automotive disc brake"},
 special:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Car%20Parts%20(16258509441).jpg?width=900",source:"https://commons.wikimedia.org/wiki/File:Car_Parts_(16258509441).jpg",label:"Automotive spare parts"}
};
export function categoryPhoto(id:string):PartPhoto{return partPhotography[id]??partPhotography.special}
