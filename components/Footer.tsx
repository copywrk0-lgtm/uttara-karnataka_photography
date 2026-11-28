import Link from 'next/link';
import { ArrowUp, Instagram, Phone, MessageCircle } from 'lucide-react';
import { INSTAGRAM, CONTACT_PHONE, YOUTUBE } from '@/lib/constants';

export default function Footer() {
  return (
    <footer>
      <div>UKP</div>
      <div className="footer-main">
        <p>Uttara Karnataka Photography · Based in Uttara Karnataka · Available for travel</p>
        <div className="footer-links">
          <a href={`tel:+${CONTACT_PHONE}`}><Phone size={12}/> +91 86608 83238</a>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer"><Instagram size={12}/> Instagram</a>
          <a href={YOUTUBE} target="_blank" rel="noreferrer"><span>▶</span> YouTube</a>
          <a href={`https://wa.me/${CONTACT_PHONE}`} target="_blank" rel="noreferrer"><MessageCircle size={12}/> WhatsApp</a>
        </div>
        <small>© {new Date().getFullYear()} Uttara Karnataka Photography · Please review our privacy notice before submitting an enquiry.</small>
      </div>
      <Link href="#top">BACK TO TOP <ArrowUp size={13}/></Link>
    </footer>
  );
}