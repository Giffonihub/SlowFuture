import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  Clock, 
  Users, 
  Navigation, 
  Flame, 
  Leaf, 
  CheckCircle2, 
  BarChart3, 
  Zap, 
  Target, 
  Award,
  Linkedin,
  Mail,
  ExternalLink,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  ChartData,
  ChartOptions
} from 'chart.js';
import { Radar } from 'react-chartjs-2';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

// --- Types ---
interface Profile {
  name: string;
  values: number[];
  color: string;
}

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-bg-dark/95 backdrop-blur-md py-4 border-b border-primary/10' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-baseline gap-2">
          <span className="font-serif text-2xl font-bold tracking-tight text-paper">Slow Future</span>
          <span className="text-[10px] uppercase tracking-widest text-primary font-mono hidden sm:inline">by Giffoni Innovation Hub</span>
        </div>
        <div className="hidden md:flex items-center gap-10">
          <a href="#problem" className="text-sm uppercase tracking-widest text-paper/70 hover:text-primary transition-colors">Il Problema</a>
          <a href="#framework" className="text-sm uppercase tracking-widest text-paper/70 hover:text-primary transition-colors">Framework</a>
          <a href="#applications" className="text-sm uppercase tracking-widest text-paper/70 hover:text-primary transition-colors">Case Study</a>
          <a href="mailto:luca@giffonihub.com" className="px-6 py-2 border border-primary/30 rounded-full text-xs uppercase tracking-widest hover:bg-primary hover:text-bg-dark transition-all duration-300">Richiedi Demo</a>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative min-height-[100vh] flex flex-col justify-center items-center pt-32 pb-20 overflow-hidden bg-bg-dark">
      {/* Decorative texture overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #C8A96E 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="container mx-auto px-6 text-center z-10"
      >
        <span className="inline-block text-primary font-mono text-xs uppercase tracking-[0.4em] mb-6">Un Framework Proprietario</span>
        
        <h1 className="text-6xl md:text-9xl mb-8 leading-tight tracking-tight max-w-5xl mx-auto">
          Il benessere generazionale <br />
          <span className="italic italic-primary">si misura.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-paper/60 max-w-2xl mx-auto mb-12 font-sans font-light leading-relaxed">
          Slow Future è lo strumento scientifico di Giffoni Innovation Hub per misurare, interpretare e progettare la qualità dell'esperienza umana attraverso cinque dimensioni fondamentali.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-24">
          <a href="#framework" className="group relative px-10 py-5 bg-primary text-bg-dark rounded-full font-sans font-medium text-sm uppercase tracking-widest overflow-hidden transition-all duration-500 hover:pr-12">
            <span className="relative z-10 flex items-center gap-2">Scopri il Framework <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
          </a>
          <a href="mailto:luca@giffonihub.com" className="px-10 py-5 border border-primary/20 rounded-full font-sans text-sm uppercase tracking-widest hover:border-primary/60 transition-colors">
            Richiedi una Demo
          </a>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="max-w-3xl mx-auto"
        >
          <div className="h-[1px] w-24 bg-primary/30 mx-auto mb-8"></div>
          <blockquote className="text-2xl md:text-3xl font-serif italic text-paper/90 leading-snug">
            "Abbiamo misurato la longevità in anni vissuti. <br className="hidden md:block" />È ora di misurarla in esperienze che vale la pena vivere."
          </blockquote>
          <footer className="mt-4 text-xs font-mono uppercase tracking-widest text-primary/60">
            — Luca Tesauro, Giffoni Innovation Hub
          </footer>
        </motion.div>
      </motion.div>
      
      <motion.div 
        style={{ y: y1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-primary/40 animate-bounce"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

const Problem = () => {
  const cards = [
    {
      title: "Il paradosso della generazione veloce",
      text: "Le giovani generazioni sono la più connessa e istruita della storia. Eppure i dati mostrano livelli crescenti di ansia e disconnessione. La velocità non è il problema: è la mancanza di profondità."
    },
    {
      title: "Limiti dei modelli attuali",
      text: "I framework tradizionali misurano reddito e salute fisica. Non catturano la qualità dell'esperienza vissuta, il senso di appartenenza o la capacità di progettare il futuro reale."
    },
    {
      title: "La risposta di GIH",
      text: "Dopo 10 anni di ricerca e 60+ di archivio sul comportamento giovanile, abbiamo sviluppato un framework scientifico per misurare ciò che conta davvero per la Gen Z e i Millennials."
    }
  ];

  return (
    <section id="problem" className="py-24 bg-bg-dark border-t border-primary/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {cards.map((card, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-8 border-l border-primary/10 hover:border-primary/40 transition-colors"
            >
              <span className="text-mono text-primary/40 mb-4 block text-sm">0{i+1}</span>
              <h3 className="text-2xl mb-4 font-serif text-paper">{card.title}</h3>
              <p className="text-paper/50 leading-relaxed text-sm font-sans">{card.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SFIndex = () => {
  const [activeProfile, setActiveProfile] = useState<number>(0);

  const dimensions = [
    { name: 'Time Experience', icon: <Clock />, desc: 'Controllo soggettivo del tempo e bilanciamento tra produttività e riposo.', indicators: ['Autonomia temporale', 'Stress da urgenza', 'Qualità del riposo'] },
    { name: 'Meaningful Connection', icon: <Users />, desc: 'Qualità delle relazioni umane e senso di appartenenza a comunità autentiche.', indicators: ['Fiducia interpersonale', 'Senso di comunità', 'Vicinanza percepita'] },
    { name: 'Future Agency', icon: <Navigation />, desc: 'Capacità di immaginare e costruire attivamente il proprio futuro.', indicators: ['Fiducia competenze', 'Percezione opportunità', 'Motivazione'] },
    { name: 'Existential Wellbeing', icon: <Flame />, desc: 'Il senso di significato, scopo e coerenza valoriale nella propria vita.', indicators: ['Senso di scopo', 'Resilienza emotiva', 'Soddisfazione vita'] },
    { name: 'Experience Ecology', icon: <Leaf />, desc: 'Rapporto con l\'ambiente fisico e digitale; qualità degli spazi vissuti.', indicators: ['Digital wellbeing', 'Sostenibilità quotidiana', 'Comfort abitativo'] }
  ];

  const profiles: Profile[] = [
    { name: "Framework Default", values: [72, 58, 65, 80, 61], color: '#C8A96E' },
    { name: "Professionista Urbano", values: [55, 50, 70, 60, 45], color: '#A98B5E' },
    { name: "Studente Universitario", values: [65, 72, 55, 68, 58], color: '#4A7C6F' },
    { name: "Under 25 Periferia", values: [48, 62, 40, 55, 38], color: '#7C4A4A' }
  ];

  const averageScore = Math.round(profiles[activeProfile].values.reduce((a, b) => a + b, 0) / 5);

  const data: ChartData<'radar'> = {
    labels: dimensions.map(d => d.name),
    datasets: [
      {
        label: profiles[activeProfile].name,
        data: profiles[activeProfile].values,
        backgroundColor: `${profiles[activeProfile].color}33`,
        borderColor: profiles[activeProfile].color,
        borderWidth: 2,
        pointBackgroundColor: profiles[activeProfile].color,
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: profiles[activeProfile].color,
      },
    ],
  };

  const options: ChartOptions<'radar'> = {
    scales: {
      r: {
        min: 0,
        max: 100,
        beginAtZero: true,
        angleLines: { color: 'rgba(38, 38, 38, 0.1)' },
        grid: { color: 'rgba(38, 38, 38, 0.1)' },
        pointLabels: {
          color: '#262626',
          font: { family: 'DM Sans', size: 10, weight: 500 },
        },
        ticks: { display: false }
      }
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => `Punteggio: ${context.raw}`
        }
      }
    }
  };

  return (
    <section id="framework" className="py-32 bg-bg-cream text-ink">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="w-full lg:w-1/2">
            <span className="text-secondary font-mono text-xs uppercase tracking-widest mb-4 block">Metodologia Scientifica</span>
            <h2 className="text-4xl md:text-6xl mb-8 leading-tight">Lo Slow Future <br />Index (SFI)</h2>
            <p className="text-xl text-ink/70 mb-12 font-sans font-light">
              Un indice composito 0–100 che misura la qualità dell'esperienza generazionale attraverso cinque dimensioni fondamentali:
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
              {dimensions.map((dim, i) => (
                <div key={i} className="group">
                  <div className="flex items-center gap-4 mb-3 text-secondary">
                    <div className="p-2 border border-secondary/20 rounded-lg group-hover:bg-secondary group-hover:text-bg-cream transition-colors">
                      {React.cloneElement(dim.icon as React.ReactElement, { size: 20 })}
                    </div>
                    <h4 className="font-serif text-lg font-medium">{dim.name}</h4>
                  </div>
                  <p className="text-ink/60 text-sm leading-relaxed">{dim.desc}</p>
                </div>
              ))}
            </div>

            <div className="p-6 bg-ink/5 rounded-2xl border border-ink/5">
              <h5 className="font-mono text-[10px] uppercase tracking-widest mb-4 opacity-50">Intervallo di Benessere</h5>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-xs"><div className="w-2 h-2 rounded-full bg-red-800"></div> &lt;40 Criticità</div>
                <div className="flex items-center gap-2 text-xs"><div className="w-2 h-2 rounded-full bg-amber-600"></div> 40-60 Attenzione</div>
                <div className="flex items-center gap-2 text-xs"><div className="w-2 h-2 rounded-full bg-secondary/60"></div> 60-90 Benessere</div>
                <div className="flex items-center gap-2 text-xs"><div className="w-2 h-2 rounded-full bg-secondary"></div> 90+ Eccellenza</div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex flex-col items-center">
            <div className="relative w-full max-w-[500px] aspect-square mb-12 bg-bg-cream backdrop-blur-sm rounded-full p-10 border border-ink/10 shadow-2xl">
              <Radar data={data} options={options} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                <span className="block text-4xl font-mono font-medium text-ink">{averageScore}</span>
                <span className="text-[10px] uppercase tracking-widest opacity-40">SFI Score</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {profiles.map((p, i) => (
                <button
                  key={i}
                  onClick={() => setActiveProfile(i)}
                  className={`px-6 py-3 rounded-full text-xs uppercase tracking-widest transition-all ${activeProfile === i ? 'bg-ink text-paper scale-105 shadow-lg' : 'bg-ink/5 text-ink hover:bg-ink/10'}`}
                >
                  {p.name}
                </button>
              ))}
            </div>
            
            <p className="mt-8 text-[10px] font-mono uppercase tracking-[0.2em] opacity-40 text-center">
              DOI: 10.5281/zenodo.19091886 | Metodologia GIH
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { title: "Misuriamo", subtitle: "Survey Proprietaria", desc: "Somministriamo il protocollo SFI a dipendenti, studenti o cittadini per stabilire una baseline oggettiva." },
    { title: "Interpretiamo", subtitle: "Workshop di Sense-making", desc: "Trasformiamo i dati in narrativa strategica, identificando leve d'intervento e dimensioni critiche." },
    { title: "Progettiamo", subtitle: "Co-design Esperienziale", desc: "Creiamo format, policy o programmi su misura sfruttando il portfolio di esperienze testate da GIH." }
  ];

  return (
    <section className="py-32 bg-bg-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <span className="text-primary font-mono text-xs uppercase tracking-widest mb-4 block">Processo Operativo</span>
          <h2 className="text-4xl md:text-6xl mb-6">Come lavoriamo</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative text-center group"
            >
              <div className="text-7xl font-serif italic text-primary/10 absolute -top-12 left-1/2 -translate-x-1/2 z-0">
                0{i+1}
              </div>
              <div className="relative z-10">
                <h4 className="text-primary text-xs font-mono uppercase tracking-widest mb-2">{step.subtitle}</h4>
                <h3 className="text-3xl mb-6 font-serif">{step.title}</h3>
                <p className="text-paper/50 font-sans leading-relaxed text-sm max-w-[280px] mx-auto">{step.desc}</p>
              </div>
              {i < 2 && (
                <div className="hidden lg:block absolute top-[20%] -right-6 text-primary/20">
                  <ArrowRight size={32} />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Applications = () => {
  const cards = [
    { title: "Corporate & HR", desc: "Misura il benessere dei talenti under 35. Riduci turnover e aumenta l'engagement con una cultura che ha valore.", tag: "Employment Branding" },
    { title: "Fondazioni & PA", desc: "Dai forma a policy giovanili basate su dati reali. Misurazioni territoriali come Calascio Innovation Playground.", tag: "Politiche Pubbliche" },
    { title: "Università & Ricerca", desc: "Collaboriamo con laboratori d'eccellenza come ELIZA Lab (Orientale) per studi longitudinali di impatto.", tag: "R&D Accademica" },
    { title: "Banking & Retail", desc: "Lo SFI come strumento di segmentazione e engagement per attrarre e fidelizzare le nuove generazioni.", tag: "User Awareness" }
  ];

  return (
    <section id="applications" className="py-32 bg-bg-cream/50 text-ink overflow-hidden border-y border-ink/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-secondary font-mono text-xs uppercase tracking-widest mb-4 block">Casi d'Uso</span>
            <h2 className="text-4xl md:text-6xl leading-tight">Applicazioni del Framework</h2>
          </div>
          <div className="pb-4">
            <a href="mailto:luca@giffonihub.com" className="text-secondary hover:text-ink transition-colors flex items-center gap-2 uppercase text-xs tracking-widest font-medium border-b border-secondary/20 pb-1">
              Guarda i Report <ExternalLink size={14} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-secondary/5 flex flex-col justify-between min-h-[400px]"
            >
              <div>
                <span className="px-3 py-1 bg-secondary/5 text-secondary text-[10px] uppercase font-mono tracking-widest rounded-full mb-8 inline-block">
                  {card.tag}
                </span>
                <h4 className="text-2xl font-serif mb-6">{card.title}</h4>
                <p className="text-ink/60 text-sm leading-relaxed mb-8">{card.desc}</p>
              </div>
              <div className="border-t border-secondary/10 pt-6">
                <CheckCircle2 size={24} className="text-secondary opacity-30" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyGIH = () => {
  const stats = [
    { value: "22.100", label: "Partecipanti eventi 2025", desc: "+35% vs 2024" },
    { value: "7.135", label: "Studenti formati", desc: "Engagement diretto" },
    { value: "21", label: "Startup supportate", desc: "Incubatore GIH" },
    { value: "60+", label: "Anni di Archivio", desc: "Giffoni Film Festival" }
  ];

  return (
    <section className="py-32 bg-bg-dark relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform origin-top-right"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="w-full lg:w-1/2">
            <span className="text-primary font-mono text-xs uppercase tracking-widest mb-4 block">L'Eredità</span>
            <h2 className="text-4xl md:text-6xl mb-8">Perché Giffoni Innovation Hub</h2>
            <p className="text-paper/60 text-lg mb-10 leading-relaxed font-light">
              GIH è il luogo in cui cultura, innovazione e giovani generazioni si incontrano da oltre 10 anni. Spin-off del Giffoni Film Festival, ha costruito un patrimonio unico al mondo di conoscenza sulle aspirazioni dei giovani, trasformandole in benchmark scientifico.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-bg-dark bg-primary/20 flex items-center justify-center overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Avatar${i}&backgroundColor=C8A96E`} alt="user" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <span className="block font-medium">Community Core</span>
                <span className="text-paper/40 text-xs">Oltre 2,5M giovani coinvolti storicamente</span>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 grid grid-cols-2 gap-x-12 gap-y-16">
            {stats.map((stat, i) => (
              <div key={i}>
                <h4 className="text-5xl md:text-6xl font-serif text-primary mb-2">{stat.value}</h4>
                <p className="text-paper text-sm uppercase tracking-widest font-medium mb-1">{stat.label}</p>
                <p className="text-primary/40 text-[10px] uppercase font-mono tracking-widest">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const tiers = [
    { title: "Esplora", price: "15k", features: ["Survey SFI su campione (200)", "Report Dimensionale Base", "Executive Briefing Strategico"] },
    { title: "Comprendi", price: "35k", features: ["Survey Ampliata (500)", "Workshop di Sense-making", "Report Strategico Integrato", "Roadmap di Intervento"] },
    { title: "Trasforma", price: "80k", features: ["Programma Annuale Full", "Co-design di Format & Policy", "Monitoraggio Longitudinale", "Certificazione Slow Future"] }
  ];

  return (
    <section className="py-32 bg-bg-cream text-ink">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <span className="text-secondary font-mono text-xs uppercase tracking-widest mb-4 block">Investimento Impact</span>
          <h2 className="text-4xl md:text-6xl mb-6">Piani di Collaborazione</h2>
          <p className="text-ink/50 text-sm max-w-xl mx-auto italic lowercase font-mono">Prezzi indicativi. Ogni progetto è costruito su misura.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-ink/10 rounded-[40px] overflow-hidden">
          {tiers.map((tier, i) => (
            <div key={i} className={`p-12 flex flex-col justify-between ${i === 1 ? 'bg-ink text-paper border-x border-paper/10 shadow-2xl relative z-10' : 'bg-transparent'}`}>
              <div>
                <h4 className="text-sm uppercase tracking-[0.3em] font-mono mb-8 opacity-60">{tier.title}</h4>
                <div className="flex items-baseline gap-2 mb-12">
                  <span className="text-lg">da €</span>
                  <span className="text-6xl font-serif">{tier.price}</span>
                </div>
                <ul className="space-y-5 mb-16">
                  {tier.features.map((f, j) => (
                    <li key={j} className="flex gap-3 text-sm items-start">
                      <Zap size={16} className={`shrink-0 mt-0.5 ${i === 1 ? 'text-primary' : 'text-secondary'}`} />
                      <span className="opacity-80">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a 
                href="mailto:luca@giffonihub.com" 
                className={`w-full py-5 rounded-full text-center text-xs uppercase tracking-widest font-medium transition-all ${i === 1 ? 'bg-primary text-bg-dark hover:scale-105' : 'border border-ink/20 hover:border-ink'}`}
              >
                Inizia ora
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTAFinal = () => {
  return (
    <section className="py-40 bg-bg-dark relative flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 pointer-events-none blur-3xl"></div>
      
      <div className="container mx-auto px-6 text-center z-10">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
        >
          <h2 className="text-5xl md:text-8xl mb-12 max-w-4xl mx-auto leading-tight">
            Misuriamo insieme ciò che <span className="italic text-primary">conta davvero.</span>
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-8 justify-center mb-16">
            <a href="mailto:luca@giffonihub.com" className="px-12 py-6 bg-primary text-bg-dark rounded-full text-xs uppercase tracking-[0.3em] font-bold hover:px-14 transition-all">
              Scrivici
            </a>
            <a href="https://doi.org/10.5281/zenodo.19091886" target="_blank" rel="noopener noreferrer" className="px-12 py-6 border border-primary/20 rounded-full text-xs uppercase tracking-[0.3em] font-medium hover:border-primary/60 flex items-center gap-2 justify-center">
              Paper Zenodo <ExternalLink size={14} />
            </a>
          </div>

          <div className="max-w-2xl mx-auto p-8 border border-white/5 bg-white/5 backdrop-blur-md rounded-2xl">
            <p className="text-[10px] text-paper/40 uppercase tracking-[0.2em] leading-relaxed">
              Slow Future è un framework proprietario di Giffoni Innovation Hub S.r.l. <br />
              P.IVA 07962601212 | Giffoni Valle Piana (SA) | luca@giffonihub.com
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 bg-bg-dark border-t border-primary/10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3">
          <span className="font-serif text-lg">Slow Future</span>
          <span className="text-[10px] opacity-30 uppercase tracking-widest">by GIH</span>
        </div>
        
        <div className="flex items-center gap-10">
          <a href="https://www.linkedin.com/company/giffonihub/" className="text-paper/40 hover:text-primary transition-colors"><Linkedin size={20} /></a>
          <a href="mailto:luca@giffonihub.com" className="text-paper/40 hover:text-primary transition-colors"><Mail size={20} /></a>
          <a href="https://doi.org/10.5281/zenodo.19091886" className="text-paper/40 hover:text-primary transition-colors font-mono text-[10px] uppercase tracking-widest">DOI paper</a>
        </div>

        <div className="text-[10px] text-paper/30 font-mono uppercase tracking-widest whitespace-nowrap">
          © 2025 GIFFONI INNOVATION HUB — TUTTI I DIRITTI RISERVATI
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="bg-bg-dark text-paper">
      <Navbar />
      <Hero />
      <Problem />
      <SFIndex />
      <HowItWorks />
      <Applications />
      <WhyGIH />
      <Pricing />
      <CTAFinal />
      <Footer />
    </div>
  );
}
