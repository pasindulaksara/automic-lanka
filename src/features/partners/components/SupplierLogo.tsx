type Props={slug:'frey'|'raceorly'|'vika'};
export default function SupplierLogo({slug}:Props){
 const label=slug==='frey'?'FREY':slug==='vika'?'VIKA':'RACEORLY';
 return <span role="img" aria-label={`${label} logo from Automic Lanka's printed company card`} className={`supplier-logo supplier-logo--${slug}`}>
   <span className="sr-only">{label}</span>
 </span>;
}
