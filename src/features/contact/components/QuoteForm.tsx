import { Send } from 'lucide-react';
import { makes } from '@/data/site';
import { useQuoteForm } from '../hooks/useQuoteForm';

export default function QuoteForm() {
  const { form, update, canSubmit, submit } = useQuoteForm();

  return (
    <form className="quote-form" onSubmit={submit}>
      <span className="eyebrow gold">SPARE PART ENQUIRY / 001</span>
      <h2>REQUEST A <em>QUOTE.</em></h2>
      <p>Share a few details. We'll prepare a WhatsApp message with everything the team needs to start.</p>
      <div className="form-grid">
        <label>YOUR NAME *<input required value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Your full name" /></label>
        <label>PHONE / WHATSAPP *<input required value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="07X XXX XXXX" /></label>
        <label>VEHICLE MAKE<select value={form.make} onChange={(e) => update('make', e.target.value)}>
          <option value="">Select make</option>
          {makes.map((make) => <option key={make}>{make}</option>)}
          <option>Other</option>
        </select></label>
        <label>MODEL<input value={form.model} onChange={(e) => update('model', e.target.value)} placeholder="e.g. C200, 320d" /></label>
        <label>YEAR<input value={form.year} onChange={(e) => update('year', e.target.value)} placeholder="e.g. 2018" /></label>
        <label>PART NUMBER<input value={form.number} onChange={(e) => update('number', e.target.value)} placeholder="If known" /></label>
        <label className="full">PART REQUIRED *<input required value={form.part} onChange={(e) => update('part', e.target.value)} placeholder="e.g. Water pump, right headlight" /></label>
        <label className="full">ADDITIONAL DETAILS<textarea rows={4} value={form.notes} onChange={(e) => update('notes', e.target.value)} placeholder="Engine code, variant, questions, etc." /></label>
      </div>
      <button className="btn btn-gold submit" type="submit" disabled={!canSubmit}>
        SEND ENQUIRY VIA WHATSAPP <Send size={18} />
      </button>
      <span className="form-disclaimer">No information is stored on this demo website. Clicking submit opens WhatsApp with your details; you send the message yourself. Attach part photographs in WhatsApp afterward.</span>
    </form>
  );
}
