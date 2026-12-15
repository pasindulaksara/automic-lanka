/**
 * Hero story copy is deliberately unique per marque.
 * Images are visual references only; get approval for public commercial use.
 */
export const heroVehicles = [
  {
    make:'Mercedes-Benz',model:'AMG',image:'/assets/hero-mercedes.webp',position:'64% center',
    kicker:'01 — THE AWAKENING',
    lines:['PRECISION','BEHIND','THE STAR.'],
    highlight:2,
    description:'From essential service parts to complex mechanical components — source the right replacement for your Mercedes-Benz.',
    note:'ENGINEERING STARTS WITH THE RIGHT PART.'
  },
  {
    make:'BMW',model:'M Series',image:'https://bmw.scene7.com/is/image/BMW/bmw-individual_bmw-special-models-7?hei=1500&wid=2400',position:'67% center',
    kicker:'02 — BUILT TO PERFORM',
    lines:['POWER','NEEDS','PRECISION.'],
    highlight:2,
    description:'Engine, braking, steering and cooling components for BMW models. Tell us your vehicle details and we’ll help with the sourcing enquiry.',
    note:'KEEP THE PERFORMANCE ALIVE.'
  },
  {
    make:'Audi',model:'RS 6 Avant',image:'https://emea-dam.audi.com/adobe/assets/urn%3Aaaid%3Aaem%3Ad25fce62-e46e-46a8-bbf4-6eab9104a30f/as/RS-Avant-Performance-Sky-Sports-F11.jpg?auto=webp&width=1886',position:'60% center',
    kicker:'03 — ENGINEERED TO MOVE',
    lines:['DETAILS','MAKE THE','DIFFERENCE.'],
    highlight:2,
    description:'From electrical systems to routine maintenance, explore component categories for Audi vehicles and request exact-fit quotations.',
    note:'ENGINEERING IN EVERY DETAIL.'
  },
  {
    make:'Porsche',model:'911 Carrera',image:'https://models.porsche.com/_next/image?q=85&url=https%3A%2F%2Fprs.porsche.com%2Fiod%2Fimage%2FJP%2F9921B2%2F1%2FN4Igxg9gdgZglgcxALlAQynAtmgLnaAZxQG0BdAGnDSwFMAnNFUOAExRFoA9cBaAGwgB3XjHrQ%2B-WjFwgqEAA74izEADc09OBlnIQrWoQDWuRSAC%2B5qrShq44qHSi6W7PQHUAFnFwMIELABBfgVPJnklAihiVEsqfkRPfCgkVBA2DgARQIBNORBFZWjmOJAFcVYAVzAXdLcQAE4GgCYARgZvzCqJjQSFhEUhBWgDkAZnzmgAUAKXzx9smqABYAMS7VgEUAUXyAVgb2-IA2AElNkAB2QIBpfKvblYeADX2HnIAOfM%2BAGQAJH4AFWWjQAWnsqDsALKXNYg-IAcVaa3yZ3coNmOwADPlboETvlfoigZkAEq-fIAeVa%2BWmgKoW32gXyW1uoIAqtNaZRwBBKs56ABPDizab5LAQAz8HK0TQoZrY5pXSxWECEWi4ZIIPogGAQeg4XRlFL5XCMaIKTQ2XTmyq0SxAA%3FclientId%3Dicc&w=1600',position:'70% center',
    kicker:'04 — DRIVEN BY DETAIL',
    lines:['NOT JUST','PARTS.','PERFORMANCE.'],
    highlight:2,
    description:'A performance car deserves careful compatibility checks. Enquire about Porsche spare parts using your OEM number or VIN.',
    note:'THE RIGHT FIT MATTERS.'
  }
] as const;
