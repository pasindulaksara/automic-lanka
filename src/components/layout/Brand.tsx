import { Link } from 'react-router-dom';
import { asset } from '@/data/site';

export default function Brand({compact=false}:{compact?:boolean}) {return <Link className={'brand '+(compact?'brand--compact':'')} to="/" aria-label="Automic Lanka home"><span className="brand__mark"><img src={asset('automic-logo')} alt="Automic Lanka shield"/></span><span className="brand__text">AUTOMIC <strong>LANKA</strong><small>DRIVEN BY QUALITY. POWERED BY VALUE.</small></span></Link>}
