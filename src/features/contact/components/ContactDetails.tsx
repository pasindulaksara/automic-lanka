import { ArrowUpRight, PhoneCall, Mail, MapPin, Instagram, Facebook } from 'lucide-react';
import { CONTACT } from '@/data/site';

export default function ContactDetails() {
  return (
    <div className="contact-left">
      <span className="eyebrow gold">VISIT / CALL / MESSAGE</span>
      <h2>REAL PEOPLE.<br /><em>REAL ANSWERS.</em></h2>
      <div className="contact-method"><PhoneCall size={22} /><div><span>PHONE & WHATSAPP</span><a href={'tel:' + CONTACT.phone}>{CONTACT.displayPhone}</a></div></div>
      <div className="contact-method"><Mail size={22} /><div><span>EMAIL</span><a href={'mailto:' + CONTACT.email}>{CONTACT.email}</a></div></div>
      <div className="contact-method"><MapPin size={22} /><div><span>VISIT US</span><p>{CONTACT.address}</p>
        <a className="minor-link" href="https://www.google.com/maps/search/?api=1&query=194B%20High%20Level%20Road%20Maharagama%20Sri%20Lanka" target="_blank" rel="noreferrer">GET DIRECTIONS <ArrowUpRight size={15} /></a>
      </div></div>
      <div className="contact-social">
        <a href="https://www.instagram.com/automiclanka.lk/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
        <a href="https://web.facebook.com/p/Automic-Lanka-61567720143713/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a>
      </div>
    </div>
  );
}
