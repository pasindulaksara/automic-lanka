export const CONTACT = {
  phone: '+94760223288',
  displayPhone: '+94 76 022 3288',
  email: 'automic@merctee.com',
  address: '194B, High Level Road, Maharagama, Sri Lanka',
};
export const categories = [
 {id:'engine',num:'01',title:'Engine & Performance',short:'Engine',description:'Cylinder heads, intake manifolds, valve covers, pistons and camshafts.',items:['Cylinder head','Intake manifold','Valve cover','Pistons','Camshaft'],icon:'engine'},
 {id:'cooling',num:'02',title:'Cooling Systems',short:'Cooling',description:'Radiator fans, water pumps, oil coolers, thermostats and coolant hoses.',items:['Water pump','Radiator fan','Oil cooler','Thermostat','Coolant hose'],icon:'cool'},
 {id:'electrical',num:'03',title:'Electrical & Body',short:'Electrical',description:'Headlights, taillights, mirrors and selected electrical components.',items:['Headlights','Taillights','Mirrors','Electrical components'],icon:'electric'},
 {id:'steering',num:'04',title:'Steering & Handling',short:'Steering',description:'Axial rods, tie rod ends, pressure pumps and steering racks.',items:['Axial rod','Tie rod end','Pressure pump','Steering rack'],icon:'steer'},
 {id:'maintenance',num:'05',title:'Service & Maintenance',short:'Maintenance',description:'Air, oil and fuel filters, wiper blades and routine replacements.',items:['Air filter','Oil filter','Fuel filter','Wiper blade'],icon:'service'},
 {id:'suspension',num:'06',title:'Suspension Components',short:'Suspension',description:'Ask us to source compatible suspension and ride-control components.',items:['Control arms','Bushings','Shock absorbers','Struts'],icon:'susp'},
 {id:'braking',num:'07',title:'Braking Components',short:'Brakes',description:'Request replacement braking components by vehicle or part number.',items:['Brake pads','Brake discs','Calipers'],icon:'brake'},
 {id:'special',num:'08',title:'Special Order Parts',short:'Special orders',description:'Can’t find the exact part? Send us your specifications for a sourcing enquiry.',items:['Specific part numbers','Hard-to-find items','Import requests'],icon:'special'},
];
export const makes=['Mercedes-Benz','BMW','Audi','Land Rover','MINI','Porsche','Volkswagen','Volvo','Jaguar','Other make — enquire'];
export const whatsapp=(message:string)=>`https://wa.me/94760223288?text=${encodeURIComponent(message)}`;
export const asset=(name:string)=>`/assets/${name}.webp`;
