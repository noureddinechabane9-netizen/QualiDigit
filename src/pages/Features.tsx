import { motion } from 'motion/react';
import { Tablet, PenTool, Users, LayoutDashboard, Zap, ShieldCheck, Search, Bell } from 'lucide-react';

const features = [
  {
    icon: Tablet,
    title: "Interface Tactile Intuitive",
    desc: "Conçue spécifiquement pour les tablettes terrain. Saisie rapide, boutons larges et navigation simplifiée pour les opérateurs."
  },
  {
    icon: PenTool,
    title: "Signature Électronique",
    desc: "Validez vos documents et enregistrements avec une signature numérique sécurisée conforme aux normes d'audit."
  },
  {
    icon: Users,
    title: "Accès Multi-utilisateurs",
    desc: "Gérez les droits d'accès par profil (Opérateur, Responsable Qualité, Direction). Travail collaboratif en temps réel."
  },
  {
    icon: LayoutDashboard,
    title: "Dashboard en Temps Réel",
    desc: "Visualisez vos indicateurs clés (KPI) instantanément. Taux de non-conformité, état d'avancement des CAPA, etc."
  },
  {
    icon: Zap,
    title: "Mode Hors-ligne",
    desc: "Continuez à travailler même en cas de coupure réseau. Les données se synchronisent automatiquement dès le retour de la connexion."
  },
  {
    icon: ShieldCheck,
    title: "Validation des Données",
    desc: "Contrôles automatiques lors de la saisie pour éviter les erreurs (champs obligatoires, plages de valeurs, formats)."
  },
  {
    icon: Search,
    title: "Recherche Intelligente",
    desc: "Retrouvez n'importe quel document ou enregistrement en quelques secondes grâce à l'indexation complète."
  },
  {
    icon: Bell,
    title: "Alertes & Notifications",
    desc: "Soyez informé immédiatement par email ou notification push en cas de dérive ou d'action urgente à mener."
  }
];

export default function Features() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Fonctionnalités Avancées</h1>
          <p className="text-xl text-slate-600">
            Une technologie de pointe au service de votre conformité et de votre productivité.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:border-blue-200 transition-colors group"
            >
              <div className="bg-slate-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-50 transition-colors">
                <feature.icon className="w-6 h-6 text-slate-400 group-hover:text-blue-600 transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Visual Feature Highlight */}
        <div className="mt-32 grid lg:grid-cols-2 gap-16 items-center bg-slate-50 rounded-[3rem] p-12 lg:p-20">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <img
                src="https://picsum.photos/seed/dashboard/800/600"
                alt="Dashboard Interface"
                className="rounded-2xl shadow-2xl border border-white"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -top-6 -left-6 bg-blue-600 text-white p-4 rounded-xl shadow-lg">
                <LayoutDashboard className="w-8 h-8" />
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Le pilotage de votre qualité n'a jamais été aussi simple</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Notre interface a été testée et approuvée par des opérateurs de production. Pas besoin d'être un expert en informatique pour utiliser QualiDigit DZ.
            </p>
            <div className="space-y-4">
              {[
                "Zéro formation complexe nécessaire",
                "Support technique local en Algérie",
                "Mises à jour régulières incluses"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 font-semibold text-slate-800">
                  <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
