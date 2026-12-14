import PageHero from '@/components/ui/PageHero';
import PageWrap from '@/components/ui/PageWrap';
import ContactDetails from '../components/ContactDetails';
import QuoteForm from '../components/QuoteForm';

export default function ContactPage() {
  return (
    <PageWrap title="Contact & Quote">
      <PageHero kicker="LET'S FIND YOUR PART" title="WHAT ARE YOU" emphasis="LOOKING FOR?" description="Tell us what you drive and the part you need. Your enquiry will open in WhatsApp so you can speak directly with the Automic Lanka team." />
      <section className="contact-layout">
        <ContactDetails />
        <QuoteForm />
      </section>
    </PageWrap>
  );
}
