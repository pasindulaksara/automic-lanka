import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { whatsapp } from '@/data/site';
import Brand from './Brand';
import { navigation as nav } from '@/config/navigation';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const onHome = location.pathname === '/';

  useEffect(() => {
    setOpen(false);
    const update = () => setScrolled(window.scrollY > 56);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [location.pathname]);

  const overlay = onHome && !scrolled && !open;
  return <header className={'site-header '+(overlay?'site-header--transparent':'site-header--solid')+(scrolled?' site-header--scrolled':'')}>
    <div className="header-inner">
      <Brand />
      <nav className={'nav '+(open?'nav--open':'')} aria-label="Primary navigation">
        {nav.map(([to,label])=><NavLink key={to} end={to==='/'} to={to} onClick={()=>setOpen(false)} className={({isActive})=>isActive?'nav-link active':'nav-link'}>{label}</NavLink>)}
        <a className="nav-mobile-cta" href={whatsapp('Hi Automic Lanka, I would like to enquire about a spare part.')} target="_blank" rel="noreferrer">Ask for a part <ArrowUpRight size={16}/></a>
      </nav>
      <a className="header-cta" href={whatsapp('Hi Automic Lanka, I would like to enquire about a spare part.')} target="_blank" rel="noreferrer">REQUEST A PART <ArrowUpRight size={16}/></a>
      <button type="button" className="menu-btn" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label={open?'Close menu':'Open menu'}>{open?<X/>:<Menu/>}</button>
    </div>
  </header>;
}
