import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CURRENT_YEAR = new Date().getFullYear();

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link className="brand" to="/" aria-label="STAYFLOW home">
        <span className="brand-mark">S</span>
        <span>STAYFLOW</span>
      </Link>
      <span className="footer-note">A little more room to feel at home.</span>
      <Link className="footer-contact" to="/contact">
        Get in touch <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
      <small>© {CURRENT_YEAR} STAYFLOW</small>
    </footer>
  );
}
