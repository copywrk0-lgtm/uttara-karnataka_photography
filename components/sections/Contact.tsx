'use client';

import { useState } from 'react';
import { ArrowUpRight, Instagram, Phone, MessageCircle } from 'lucide-react';
import SectionKicker from '@/components/ui/SectionKicker';
import { waUrl } from '@/lib/utils';
import { INSTAGRAM, CONTACT_PHONE } from '@/lib/constants';

export default function Contact() {
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = `Hi Uttara Karnataka Photography! I'm ${f.get('name')}. I'm interested in ${f.get('type')}. Date: ${f.get('date') || 'TBD'}. Location: ${f.get('where') || 'TBD'}. Phone: ${f.get('phone') || ''}. ${f.get('message') || ''}`;
    window.open(waUrl(msg), '_blank');
    setSent(true);
  }

  return (
    <section id="contact" className="contact section-dark">
      <div className="contact-inner">
        <SectionKicker>09 / LET'S TALK</SectionKicker>
        <h2>Your story<br /><em>starts here.</em></h2>
        <p className="contact-intro">Tell us your date, city and what you're planning. We'll reply on WhatsApp.</p>

        <div className="contact-quick">
          <a href={`tel:+${CONTACT_PHONE}`}><Phone size={15} /> +91 86608 83238</a>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer"><Instagram size={15} /> Instagram</a>
          <a href={`https://wa.me/${CONTACT_PHONE}`} target="_blank" rel="noreferrer"><MessageCircle size={15} /> WhatsApp</a>
        </div>

        <form onSubmit={submit}>
          <div className="field-row">
            <label>YOUR NAME<input name="name" required placeholder="Name" /></label>
            <label>PHONE<input name="phone" required placeholder="+91" /></label>
          </div>

          <div className="field-row">
            <label>
              WHAT ARE WE PHOTOGRAPHING?
              <select name="type" defaultValue="" required>
                <option value="" disabled>Select one</option>
                <option>Wedding</option>
                <option>Pre-Wedding</option>
                <option>Portraits</option>
                <option>Films</option>
              </select>
            </label>
            <label>DATE<input name="date" type="date" /></label>
          </div>

          <label>WHERE?<input name="where" placeholder="City / venue" /></label>
          <label>TELL US A LITTLE ABOUT IT<textarea name="message" rows={4} placeholder="A few words about your story…" /></label>

          <button className="submit" type="submit">
            {sent ? 'OPENED WHATSAPP ✓' : 'START THE CONVERSATION'} <ArrowUpRight size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}