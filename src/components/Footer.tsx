import { ShieldCheck, Mail, Phone, MapPin, Linkedin, Facebook, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                QualiDigit <span className="text-blue-600">DZ</span>
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed">
              Leader de la digitalisation des systèmes d'assurance qualité en Algérie. 
              Solutions EURL complètes combinant logiciel QMS, matériel et expertise technique.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-blue-500 transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="hover:text-blue-500 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-blue-500 transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Solutions</h3>
            <ul className="space-y-4">
              <li><Link to="/solutions" className="hover:text-blue-500 transition-colors">Logiciel QMS</Link></li>
              <li><Link to="/solutions" className="hover:text-blue-500 transition-colors">Tablettes Connectées</Link></li>
              <li><Link to="/solutions" className="hover:text-blue-500 transition-colors">Infrastructure Réseau</Link></li>
              <li><Link to="/features" className="hover:text-blue-500 transition-colors">Checklists Digitales</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Entreprise</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="hover:text-blue-500 transition-colors">À propos</Link></li>
              <li><Link to="/sectors" className="hover:text-blue-500 transition-colors">Secteurs d'activité</Link></li>
              <li><Link to="/packs" className="hover:text-blue-500 transition-colors">Nos Packs</Link></li>
              <li><Link to="/contact" className="hover:text-blue-500 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-500 shrink-0" />
                <span>Alger, Algérie</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-500 shrink-0" />
                <span>+213 (0) 555 00 00 00</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-500 shrink-0" />
                <span>contact@qualidigit.dz</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} QualiDigit DZ EURL. Tous droits réservés.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-slate-300">Mentions légales</a>
            <a href="#" className="hover:text-slate-300">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
