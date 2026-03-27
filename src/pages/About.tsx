import { motion } from 'motion/react';
import { ShieldCheck, Target, Eye, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl font-extrabold text-slate-900 mb-8">Expertise en Digitalisation Qualité en Algérie</h1>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              QualiDigit DZ est une EURL algérienne née de la volonté d'accompagner les entreprises locales dans leur transformation digitale. Nous combinons une expertise pointue en assurance qualité et une maîtrise des nouvelles technologies.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Notre mission est simple : rendre l'excellence opérationnelle accessible à toutes les industries algériennes grâce à des outils simples, robustes et conformes aux standards internationaux.
            </p>
          </motion.div>
          <div className="relative">
            <img
              src="https://picsum.photos/seed/team/800/600"
              alt="Notre équipe"
              className="rounded-3xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
              <p className="text-4xl font-bold text-blue-600 mb-1">100%</p>
              <p className="text-sm font-bold text-slate-900 uppercase tracking-wider">Algérien</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 mb-32">
          {[
            {
              icon: Target,
              title: "Notre Mission",
              desc: "Fournir des solutions technologiques qui garantissent la conformité et la sécurité des produits pour le consommateur final."
            },
            {
              icon: Eye,
              title: "Notre Vision",
              desc: "Devenir le partenaire de référence pour la digitalisation industrielle en Algérie d'ici 2030."
            },
            {
              icon: Award,
              title: "Nos Valeurs",
              desc: "Intégrité, innovation, proximité client et excellence technique dans chaque déploiement."
            }
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <item.icon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-slate-50 rounded-[3rem] p-12 lg:p-20">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Pourquoi nous faire confiance ?</h2>
            <div className="grid sm:grid-cols-2 gap-8 text-left">
              <div className="flex gap-4">
                <ShieldCheck className="w-6 h-6 text-blue-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-900">Support Local</h4>
                  <p className="text-slate-600 text-sm">Une équipe disponible sur Alger pour intervenir rapidement sur votre site.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <ShieldCheck className="w-6 h-6 text-blue-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-900">Expertise Métier</h4>
                  <p className="text-slate-600 text-sm">Nous comprenons les contraintes de l'assurance qualité industrielle.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <ShieldCheck className="w-6 h-6 text-blue-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-900">Solution Évolutive</h4>
                  <p className="text-slate-600 text-sm">Notre logiciel grandit avec votre entreprise et ses nouveaux besoins.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <ShieldCheck className="w-6 h-6 text-blue-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-900">Matériel Certifié</h4>
                  <p className="text-slate-600 text-sm">Nous ne fournissons que du matériel testé pour l'usage industriel.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
