import { motion } from 'motion/react';
import { FileText, AlertCircle, RefreshCw, ClipboardCheck, History, Tablet, Cloud, Database, Network, Shield, Users } from 'lucide-react';

const softwareFeatures = [
  {
    icon: FileText,
    title: "Gestion Documentaire",
    desc: "Centralisez vos procédures, modes opératoires et enregistrements. Versioning automatique et workflow d'approbation."
  },
  {
    icon: AlertCircle,
    title: "Non-Conformités",
    desc: "Déclarez et suivez les non-conformités en temps réel avec notification automatique des responsables."
  },
  {
    icon: RefreshCw,
    title: "CAPA (Actions Correctives)",
    desc: "Gérez vos plans d'actions correctives et préventives. Suivi de l'efficacité et clôture sécurisée."
  },
  {
    icon: ClipboardCheck,
    title: "Checklists Digitales",
    desc: "Créez des formulaires dynamiques pour vos contrôles en ligne, audits internes et inspections terrain."
  },
  {
    icon: History,
    title: "Traçabilité Totale",
    desc: "Audit trail complet conforme aux exigences réglementaires. Qui a fait quoi, quand et pourquoi."
  }
];

export default function Solutions() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Nos Solutions Digitales</h1>
          <p className="text-xl text-slate-600">
            Une approche 360° pour transformer votre assurance qualité en un levier de performance.
          </p>
        </div>

        {/* Software Section */}
        <div className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-1 bg-slate-200" />
            <h2 className="text-2xl font-bold text-slate-900 uppercase tracking-widest">Logiciel QMS</h2>
            <div className="h-px flex-1 bg-slate-200" />
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {softwareFeatures.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Hardware Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
              Matériel Professionnel
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Tablettes Terrain Connectées</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Nous fournissons des tablettes industrielles durcies, conçues pour résister aux environnements exigeants (poussière, humidité, chocs). 
              Elles sont pré-configurées avec notre logiciel pour une utilisation immédiate dès la sortie de boîte.
            </p>
            <ul className="space-y-4">
              {[
                "Écrans haute visibilité (même avec gants)",
                "Autonomie batterie longue durée (8h+)",
                "Connectivité Wi-Fi optimisée",
                "Coques de protection certifiées"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700">
                  <Tablet className="w-5 h-5 text-blue-600" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://picsum.photos/seed/tablet/800/600"
                alt="Tablettes industrielles"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-[200px]">
              <p className="text-sm font-bold text-slate-900 mb-1">Installation incluse</p>
              <p className="text-xs text-slate-500">Configuration sur site par nos techniciens en Algérie.</p>
            </div>
          </div>
        </div>

        {/* Infrastructure Section */}
        <div className="bg-slate-900 rounded-[2.5rem] p-12 lg:p-20 text-white overflow-hidden relative">
          <div className="relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold mb-6">Infrastructure Réseau & Sécurité</h2>
              <p className="text-slate-400 text-lg">
                Choisissez le mode de déploiement qui correspond à votre politique de sécurité informatique.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700">
                <div className="bg-blue-600/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                  <Database className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Solution On-Premise</h3>
                <p className="text-slate-400 mb-6 leading-relaxed">
                  Installation sur vos propres serveurs locaux en Algérie. Vos données ne quittent jamais votre entreprise. Idéal pour les secteurs sensibles.
                </p>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-2"><Network className="w-4 h-4 text-blue-500" /> Installation réseau local incluse</li>
                  <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-blue-500" /> Sécurité maximale des données</li>
                </ul>
              </div>

              <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700">
                <div className="bg-blue-600/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                  <Cloud className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Solution Cloud</h3>
                <p className="text-slate-400 mb-6 leading-relaxed">
                  Accès via internet sur nos serveurs sécurisés. Pas d'infrastructure à gérer, mise en œuvre ultra-rapide et accès multi-sites facilité.
                </p>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-2"><RefreshCw className="w-4 h-4 text-blue-500" /> Mises à jour automatiques</li>
                  <li className="flex items-center gap-2"><Users className="w-4 h-4 text-blue-500" /> Accès distant sécurisé</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        </div>
      </div>
    </div>
  );
}
