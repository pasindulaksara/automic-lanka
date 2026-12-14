import { useState } from 'react';
import type { FormEvent } from 'react';
import { whatsapp } from '@/data/site';
import type { QuoteFormValues } from '../types/quote';
import { buildWhatsAppMessage } from '../utils/buildWhatsAppMessage';

const initialValues: QuoteFormValues = {
  name: '', phone: '', make: '', model: '', year: '', part: '', number: '', notes: '',
};

export function useQuoteForm() {
  const [form, setForm] = useState<QuoteFormValues>(initialValues);
  const update = (key: keyof QuoteFormValues, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));
  const canSubmit = Boolean(form.name.trim() && form.phone.trim() && form.part.trim());

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) return;
    window.open(whatsapp(buildWhatsAppMessage(form)), '_blank', 'noopener,noreferrer');
  };

  return { form, update, canSubmit, submit };
}
