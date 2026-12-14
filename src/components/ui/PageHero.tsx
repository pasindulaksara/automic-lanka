

export default function PageHero({kicker,title,emphasis,description}:{kicker:string,title:string,emphasis:string,description:string}){return <section className="page-hero"><span className="eyebrow gold">{kicker}</span><h1>{title}<br/><em>{emphasis}</em></h1><p>{description}</p><div className="page-hero-watermark">AL.</div></section>}
