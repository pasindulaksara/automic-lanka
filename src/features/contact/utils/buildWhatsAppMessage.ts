import type { QuoteFormValues } from '../types/quote';

export function buildWhatsAppMessage(form: QuoteFormValues): string {
  return [
    "Hello Automic Lanka, I'd like a spare parts quotation.",
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Vehicle: ${form.make || 'Not specified'} ${form.model} ${form.year}`,
    `Part needed: ${form.part}`,
    `Part number: ${form.number || 'Unknown'}`,
    `Notes: ${form.notes || 'None'}`,
  ].join('\n');
}
