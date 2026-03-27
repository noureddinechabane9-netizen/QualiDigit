import { motion } from 'motion/react';
import { Pill, FlaskConical, Utensils, Hospital, Factory, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const sectors = [
  {
    icon: Pill,
    title: "Industrie Pharmaceutique",
    desc: "Conformité stricte aux BPF (Bonnes Pratiques de Fabrication) et gestion rigoureuse des dossiers de lots.",
    color: "bg-blue-50 text-blue-600"
  },
  {
    icon: FlaskConical,
    title: "Laboratoires",
    desc: "Traçabilité des analyses, gestion des équipements et automatisation des rapports de conformité.",
    color: "bg-purple-50 text-purple-600"
  },
  {
    icon: Utensils,
    title: "Agroalimentaire",
    desc: "Maîtrise de la chaîne du froid, plans HACCP digitaux et gestion des allergènes.",
    color: "bg-green-50 text-green-600"
  },
  {
    icon: Hospital,
    title: "Cliniques & Santé",
    desc: "Digitalisation des protocoles de soins, gestion des risques et hygiène hospitalière.",
    color: "bg-red-50 text-red-600"
  },
  {
    icon: Factory,
    title: "Industrie Générale",
    desc: "Optimisation des processus de fabrication, maintenance préventive et audits de sécurité.",
    color: "bg-orange-50 text-orange-600"
  }
];

export default function Sectors() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Secteurs d'Activité</h1>
          <p className="text-xl text-slate-600">
            Notre solution s'adapte aux exigences spécifiques de chaque industrie en Algérie.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sectors.map((sector, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white p-10 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${sector.color}`}>
                <sector.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{sector.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-8">{sector.desc}</p>
              <Link to="/contact" className="inline-flex items-center gap-2 text-blue-600 font-bold group-hover:gap-3 transition-all">
                En savoir plus
                <ChevronRight className="w-5 h-5" />
              </Link>
            </motion.div>
          ))}
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="bg-slate-900 p-10 rounded-[2rem] flex flex-col justify-center text-white"
          >
            <h3 className="text-2xl font-bold mb-4">Votre secteur n'est pas listé ?</h3>
            <p className="text-slate-400 mb-8">
              Notre logiciel est hautement configurable. Contactez-nous pour une étude personnalisée de vos besoins.
            </p>
            <Link to="/contact" className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold text-center hover:bg-slate-100 transition-colors">
              Discuter avec un expert
            </Link>
          </motion.div>
        </div>

        <div className="mt-32 relative rounded-[3rem] overflow-hidden">
          <img
            src="https://picsum.photos/seed/algeria/1200/400"
            alt="Industrie Algérie"
            className="w-full h-[400px] object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-blue-900/60 flex items-center justify-center text-center p-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-white mb-6">Accompagner la transition industrielle de l'Algérie</h2>
              <p className="text-blue-100 text-lg">
                Nous sommes fiers de contribuer à la modernisation des entreprises algériennes vers les standards de l'Industrie 4.0.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
