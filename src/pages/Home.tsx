import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Tablet, Network, ShieldCheck, BarChart3, Users, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-blue-50/50 opacity-70" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
                <Zap className="w-3 h-3" />
                Industrie 4.0 en Algérie
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                Digitalisez votre <span className="text-blue-600">système qualité</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-10 max-w-lg">
                Solution complète EURL : Logiciel QMS performant, tablettes industrielles connectées et infrastructure réseau locale sécurisée.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200"
                >
                  Demander une démo
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/solutions"
                  className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all"
                >
                  Découvrir la solution
                </Link>
              </div>
              
              <div className="mt-12 flex items-center gap-8 grayscale opacity-60">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-400">ISO 9001</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-400">ISO 13485</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-400">HACCP</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-white/20">
                <img
                  src="https://picsum.photos/seed/industry/800/600"
                  alt="Digital Quality Management"
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
              </div>
              
              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 z-20 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3"
              >
                <div className="bg-green-100 p-2 rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Conformité</p>
                  <p className="text-sm font-bold text-slate-900">100% Digitalisée</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -left-6 z-20 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3"
              >
                <div className="bg-blue-100 p-2 rounded-lg">
                  <BarChart3 className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Performance</p>
                  <p className="text-sm font-bold text-slate-900">Dashboard Temps Réel</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Presentation Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Une solution complète pour l'industrie algérienne</h2>
            <p className="text-lg text-slate-600">
              Nous ne vendons pas seulement un logiciel, nous installons un écosystème complet pour garantir votre excellence opérationnelle.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Logiciel QMS",
                desc: "Gestion documentaire, non-conformités, CAPA et checklists sur mesure."
              },
              {
                icon: Tablet,
                title: "Matériel Terrain",
                desc: "Tablettes durcies connectées pour une saisie directe en zone de production."
              },
              {
                icon: Network,
                title: "Infrastructure",
                desc: "Déploiement réseau local (On-premise) ou Cloud selon vos exigences de sécurité."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
              >
                <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  <item.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Pourquoi choisir QualiDigit DZ ?</h2>
              <div className="space-y-6">
                {[
                  { title: "Expertise Locale", desc: "Une équipe basée en Algérie pour un support réactif et une installation sur site." },
                  { title: "Conformité Normative", desc: "Solution conçue pour répondre aux exigences ISO 9001, ISO 22000 et BPF." },
                  { title: "Gain de Temps", desc: "Réduisez de 60% le temps consacré à la gestion documentaire et aux audits." },
                  { title: "Traçabilité Totale", desc: "Historique complet de chaque action avec signature électronique sécurisée." }
                ].map((reason, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1">
                      <CheckCircle2 className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{reason.title}</h4>
                      <p className="text-slate-600">{reason.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-blue-600 rounded-3xl p-12 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-6">Prêt à passer au zéro papier ?</h3>
                <p className="text-blue-100 mb-8 text-lg">
                  Rejoignez les entreprises qui ont déjà digitalisé leur assurance qualité avec nous.
                </p>
                <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors">
                  Demander une étude gratuite
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-500 rounded-full opacity-20 blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Ils nous font confiance</h2>
            <p className="text-slate-400">Témoignages de nos partenaires industriels en Algérie.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                text: "Grâce à QualiDigit, nous avons supprimé les formulaires papier en production. La traçabilité est maintenant instantanée et sans erreur.",
                author: "Directeur Qualité",
                company: "Industrie Pharmaceutique, Alger"
              },
              {
                text: "L'installation du réseau local et des tablettes a été faite avec un grand professionnalisme. Le support technique est très réactif.",
                author: "Responsable Production",
                company: "Laboratoire Agroalimentaire, Oran"
              }
            ].map((t, i) => (
              <div key={i} className="bg-slate-800 p-8 rounded-2xl border border-slate-700">
                <p className="text-lg italic text-slate-300 mb-6">"{t.text}"</p>
                <div>
                  <p className="font-bold text-white">{t.author}</p>
                  <p className="text-blue-400 text-sm">{t.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
