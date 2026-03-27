import { Check, X, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const packs = [
  {
    name: "Pack Starter",
    target: "Petites structures & Startups",
    desc: "L'essentiel pour digitaliser vos premiers processus qualité.",
    features: {
      "Gestion documentaire": true,
      "Checklists digitales": true,
      "Non-conformités": true,
      "CAPA": false,
      "Tablettes incluses": "1 Tablette",
      "Support": "Email",
      "Déploiement": "Cloud uniquement"
    }
  },
  {
    name: "Pack Standard",
    target: "PME Industrielles",
    desc: "Solution complète pour une gestion qualité intégrée.",
    popular: true,
    features: {
      "Gestion documentaire": true,
      "Checklists digitales": true,
      "Non-conformités": true,
      "CAPA": true,
      "Tablettes incluses": "3 Tablettes",
      "Support": "Email & Téléphone",
      "Déploiement": "Cloud ou Local"
    }
  },
  {
    name: "Pack Premium",
    target: "Grandes Entreprises",
    desc: "Solution sur mesure avec intégration SI et matériel illimité.",
    features: {
      "Gestion documentaire": true,
      "Checklists digitales": true,
      "Non-conformités": true,
      "CAPA": true,
      "Tablettes incluses": "Sur mesure",
      "Support": "Dédié 24/7",
      "Déploiement": "Hybride / Local"
    }
  }
];

const featureList = [
  "Gestion documentaire",
  "Checklists digitales",
  "Non-conformités",
  "CAPA",
  "Tablettes incluses",
  "Support",
  "Déploiement"
];

export default function Packs() {
  return (
    <div className="pt-32 pb-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Nos Packs de Digitalisation</h1>
          <p className="text-xl text-slate-600">
            Des solutions adaptées à la taille et aux besoins de votre entreprise en Algérie.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-24">
          {packs.map((pack, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative bg-white rounded-3xl p-8 shadow-sm border ${pack.popular ? 'border-blue-600 ring-4 ring-blue-50' : 'border-slate-200'}`}
            >
              {pack.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Le plus populaire
                </div>
              )}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{pack.name}</h3>
                <p className="text-blue-600 font-semibold text-sm mb-4">{pack.target}</p>
                <p className="text-slate-500 text-sm leading-relaxed">{pack.desc}</p>
              </div>

              <div className="space-y-4 mb-10">
                {featureList.map((feature) => (
                  <div key={feature} className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">{feature}</span>
                    <span className="font-bold text-slate-900">
                      {typeof pack.features[feature as keyof typeof pack.features] === 'boolean' ? (
                        pack.features[feature as keyof typeof pack.features] ? (
                          <Check className="w-5 h-5 text-green-500" />
                        ) : (
                          <X className="w-5 h-5 text-slate-300" />
                        )
                      ) : (
                        pack.features[feature as keyof typeof pack.features]
                      )}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                to="/contact"
                className={`block w-full text-center py-4 rounded-xl font-bold transition-all ${
                  pack.popular 
                    ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200' 
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
              >
                Demander un devis
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table (Desktop) */}
        <div className="hidden lg:block">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-slate-900">Tableau Comparatif Détaillé</h2>
          </div>
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50">
                  <th className="p-6 text-slate-900 font-bold border-b border-slate-200">Fonctionnalités</th>
                  <th className="p-6 text-slate-900 font-bold border-b border-slate-200">Starter</th>
                  <th className="p-6 text-slate-900 font-bold border-b border-slate-200">Standard</th>
                  <th className="p-6 text-slate-900 font-bold border-b border-slate-200">Premium</th>
                </tr>
              </thead>
              <tbody>
                {[
                  "Signature électronique",
                  "Accès multi-utilisateurs",
                  "Dashboard temps réel",
                  "Alertes automatiques",
                  "Export rapports PDF/Excel",
                  "Installation sur site",
                  "Formation des équipes"
                ].map((item, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-6 text-slate-600 border-b border-slate-100">{item}</td>
                    <td className="p-6 border-b border-slate-100">
                      {i < 3 ? <Check className="w-5 h-5 text-green-500" /> : <X className="w-5 h-5 text-slate-300" />}
                    </td>
                    <td className="p-6 border-b border-slate-100">
                      <Check className="w-5 h-5 text-green-500" />
                    </td>
                    <td className="p-6 border-b border-slate-100">
                      <Check className="w-5 h-5 text-green-500" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-20 bg-blue-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-6">Besoin d'une solution spécifique ?</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Nos ingénieurs peuvent adapter le logiciel et l'infrastructure à vos processus métiers complexes.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors">
            Contacter un expert
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
