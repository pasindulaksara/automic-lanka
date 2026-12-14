import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { asset } from '@/data/site';
import Reveal from '@/components/ui/Reveal';
import ArrowLink from '@/components/ui/ArrowLink';

export default function EndStory(){return <section className="end-story"><img src={asset('final-reveal')} loading="lazy" alt="Black Mercedes-AMG in illuminated automotive studio"/><div className="end-overlay"/><div className="end-inner"><span className="eyebrow">05 / 05 — THE AUTOMIC REVEAL</span><h2>YOU NAME IT.<br/><em>WE HAVE IT.</em></h2><p>Available locally or sourced upon request. The right part for the right vehicle — backed by a team that understands what you drive.</p><div className="end-actions"><Link className="btn btn-gold" to="/products">BROWSE SPARE PARTS <ArrowUpRight size={18}/></Link><Link className="btn btn-outline" to="/contact">SOURCE MY PART <ArrowUpRight size={18}/></Link></div></div></section>}
