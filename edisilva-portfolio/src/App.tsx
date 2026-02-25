/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Youtube, 
  BookOpen, 
  Shirt, 
  Mail, 
  Phone, 
  Instagram, 
  Globe, 
  ChevronRight, 
  ExternalLink,
  Code,
  Palette,
  Layout,
  Cpu,
  PenTool,
  CheckCircle2,
  Menu,
  X
} from 'lucide-react';

// --- Types ---
interface Project {
  id: number;
  title: string;
  category: 'design' | 'book' | 'video' | 'shirt';
  description: string;
  link: string;
  image: string;
  ctaText?: string;
}

// --- Data ---
const KIDS_BOOKS: Project[] = [
  {
    id: 4,
    title: "Viagem Pelas Palavras",
    category: 'book',
    description: "Livro infantil para crianças que dão seus primeiros passos no inglês.",
    link: "https://pay.hotmart.com/T82171277H?bid=1772036127003",
    image: "https://i.imgur.com/o3JMj3w.png",
    ctaText: "Compre Agora"
  },
  {
    id: 7,
    title: "Word Search For Smart Kids",
    category: 'book',
    description: "Word challenges for curious minds, perfect for rainy days or car adventures! For children aged six to ten. Embark on an educational adventure with 'Word Search for Smart Kids'! Looking to add a touch of fun to your little genius's studies? Then join us on this educational journey!",
    link: "https://www.amazon.com/Word-Search-Smart-Kids-challenges/dp/B0CNZK22VC/ref=sr_1_8?crid=8CBGQNL5ISZ6&keywords=%22word+search+for+smart+kids%22&qid=1701969050&s=books&sprefix=word+search+for+smart+kids+%2Cstripbooks-intl-ship%2C270&sr=1-8#detailBullets_feature_div",
    image: "https://i.imgur.com/TTJpOXY.png",
    ctaText: "Compre Agora"
  },
  {
    id: 6,
    title: "Animals: A Coloring Adventure",
    category: 'book',
    description: "Livro para colorir em inglês para crianças de 2 a 6 anos. Venda na Amazon Americana.",
    link: "https://www.amazon.com/Animals-Coloring-Adventure-perfect-adventure/dp/B0CPYG4WQT/ref=sr_1_5?dib=eyJ2IjoiMSJ9.A1dhvmRyBlLUJs688PCJZVJMIG6aIqPBVaCyfGRVzCTMLWlHo-qLlTEuHbDUVOHiSNIfl3JKl114T0C-qN15HLZZf3PyDjOkDi1vQetOzDG3EmCKzAfYSXoV45lPxjqGRDR_QFJSw-D84iUGMbijSg.h8NHEEr2Gd_lTCuSFGZGlCQpswqNA9Q5K_vDHSaqUfA&dib_tag=se&qid=1718822187&refinements=p_27:Edivaldo+Silva&s=books&sr=1-5&text=Edivaldo+Silva",
    image: "https://i.imgur.com/JUvoKry.png",
    ctaText: "Compre Agora"
  }
];

const TECH_BOOKS: Project[] = [
  {
    id: 2,
    title: "As 5 Linguagens de Programação mais Quentes no Mercado de Trabalho",
    category: 'book',
    description: "Esse ebook é uma introdução a cada uma das linguagens e não tem a pretensão de aprofundamento. Seu objetivo principal é que o leitor conheça os fundamentos de cada uma e possa, a partir daí, escolher aquela ou aquelas nas quais quer se aprofundar.",
    link: "https://pay.hotmart.com/T82171277H?bid=1772036127003",
    image: "https://i.imgur.com/KdNP9m3.png",
    ctaText: "Compre Agora"
  },
  {
    id: 8,
    title: "Java Descomplicado",
    category: 'book',
    description: "Você sabia que o Java é uma das linguagens de programação mais utilizadas e relevantes nos dias de hoje? Ela está presente em diversos setores, desde o desenvolvimento de aplicativos para desktop até a criação de sistemas de alta performance.",
    link: "https://pay.hotmart.com/A83393474T?bid=1772037746268",
    image: "https://i.imgur.com/glxdMgD.png",
    ctaText: "Compre Agora"
  }
];

const PROJECTS: Project[] = [
  {
    id: 3,
    title: "Camisetas Forte Cultural",
    category: 'shirt',
    description: "Estampas exclusivas para a loja virtual na Umapenca.",
    link: "https://umapenca.com/fortecultural/",
    image: "https://i.imgur.com/acyCuw5.png"
  },
  {
    id: 10,
    title: "Camiseta Forte Cultural - Modelo 2",
    category: 'shirt',
    description: "Estampa exclusiva da coleção Forte Cultural.",
    link: "https://umapenca.com/fortecultural/",
    image: "https://i.imgur.com/FCNpakR.jpeg"
  },
  {
    id: 11,
    title: "Camiseta Forte Cultural - Modelo 3",
    category: 'shirt',
    description: "Estampa exclusiva da coleção Forte Cultural.",
    link: "https://umapenca.com/fortecultural/",
    image: "https://i.imgur.com/tl0ndqP.jpeg"
  },
  {
    id: 12,
    title: "Camiseta Forte Cultural - Modelo 4",
    category: 'shirt',
    description: "Estampa exclusiva da coleção Forte Cultural.",
    link: "https://umapenca.com/fortecultural/",
    image: "https://i.imgur.com/lFc037t.jpeg"
  },
  {
    id: 13,
    title: "Camiseta Forte Cultural - Modelo 5",
    category: 'shirt',
    description: "Estampa exclusiva da coleção Forte Cultural.",
    link: "https://umapenca.com/fortecultural/",
    image: "https://i.imgur.com/XRB6Mkk.jpeg"
  },
  {
    id: 14,
    title: "Camiseta Forte Cultural - Modelo 6",
    category: 'shirt',
    description: "Estampa exclusiva da coleção Forte Cultural.",
    link: "https://umapenca.com/fortecultural/",
    image: "https://i.imgur.com/FyT5sDc.jpeg"
  },
  {
    id: 15,
    title: "Camiseta Forte Cultural - Modelo 7",
    category: 'shirt',
    description: "Estampa exclusiva da coleção Forte Cultural.",
    link: "https://umapenca.com/fortecultural/",
    image: "https://i.imgur.com/qqNJKbY.jpeg"
  },
  {
    id: 16,
    title: "Camiseta Forte Cultural - Modelo 8",
    category: 'shirt',
    description: "Estampa exclusiva da coleção Forte Cultural.",
    link: "https://umapenca.com/fortecultural/",
    image: "https://i.imgur.com/6y4PBna.jpeg"
  }
];

const YOUTUBE_CHANNELS = [
  {
    id: 1,
    title: "Procure Aqui Ofertas",
    link: "https://www.youtube.com/@ProcureAquiOfertas-ms4ll",
    image: "https://i.imgur.com/DPelOBe.png",
    description: "Canal dedicado a encontrar as melhores ofertas e promoções."
  },
  {
    id: 2,
    title: "Forte Cultural",
    link: "https://www.youtube.com/@edisilva64",
    image: "https://i.imgur.com/tznNEXM.png",
    description: "Conteúdo sobre cultura, arte e tecnologia."
  },
  {
    id: 3,
    title: "Fiz Porque Quiz",
    link: "https://www.youtube.com/@FizPorQueQuiz",
    image: "https://i.imgur.com/x4utOop.png",
    description: "Canal de quizzes e desafios de conhecimento."
  }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Sobre', href: '#about' },
    { name: 'Livros', href: '#books' },
    { name: 'Portfólio', href: '#portfolio' },
    { name: 'Canais', href: '#youtube' },
    { name: 'Contato', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <div className="text-2xl font-bold tracking-[-0.05em] uppercase text-brand-orange">
          EdiSilva
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex gap-3">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="nav-pill"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-black" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-24 left-0 w-full bg-brand-beige border-b border-black/10 p-8 flex flex-col gap-4 shadow-2xl"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-xs font-bold uppercase tracking-[0.2em] text-black"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section id="home" className="min-h-screen flex flex-col justify-center section-padding pt-40">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-full text-center md:text-left"
    >
      <h1 className="text-[20vw] md:text-[18vw] font-bold leading-[0.75] tracking-[-0.07em] uppercase text-brand-orange mb-12">
        EdiSilva
      </h1>
      <div className="flex flex-col md:flex-row items-center gap-12">
        <p className="text-lg md:text-xl text-black/60 max-w-xl leading-tight font-medium uppercase tracking-tight">
          De gerente geral na engenharia civil a autor premiado e designer digital. 
          Unindo décadas de experiência em gestão com a paixão pela criação visual.
        </p>
        <div className="flex gap-4">
          <a href="#portfolio" className="btn-pill">
            Portfólio <ChevronRight className="w-4 h-4" />
          </a>
          <a href="#contact" className="px-8 py-3 border border-black/10 rounded-full font-bold uppercase text-[10px] tracking-[0.2em] hover:bg-black hover:text-white transition-all">
            Contato
          </a>
        </div>
      </div>
    </motion.div>
  </section>
);

const About = () => (
  <section id="about" className="bg-brand-green text-white section-padding">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <div className="card-iconist bg-brand-brown aspect-[4/5] relative">
          <img 
            src="https://i.imgur.com/2JqIEeT.jpeg" 
            alt="EdiSilva" 
            className="object-cover w-full h-full opacity-80 hover:opacity-100 transition-opacity duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-12 left-12">
            <h2 className="text-4xl font-bold uppercase tracking-tighter">EdiSilva</h2>
            <p className="text-[10px] font-bold opacity-50 uppercase tracking-[0.3em] mt-2">Natal na Rua 2019</p>
          </div>
        </div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex flex-col gap-10"
      >
        <h2 className="text-6xl md:text-7xl font-bold uppercase leading-[0.85] tracking-tighter">Uma trajetória <br /> de precisão.</h2>
        <div className="space-y-6 text-white/70 text-lg leading-snug font-medium">
          <p>
            Técnico em Edificações com uma carreira sólida de 32 anos na Multicon Engenharia. Essa base técnica me deu a disciplina e o olhar analítico que hoje aplico em meus projetos criativos.
          </p>
          <p>
            Como autor, premiado pela Funarte com a peça "Laura". Publiquei diversos livros disponíveis globalmente na Amazon e Hotmart.
          </p>
          <p className="text-sm opacity-50 uppercase tracking-tight">
            Teatro: Laura; O Romance do Pavão Misterioso; A Farsa do Delegado; Metade de Mim; The Wall; Luz da Terra; Mateus e Bastiana; Anjos da Terra.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-12 pt-12 border-t border-white/10">
          <div>
            <p className="text-5xl font-bold text-brand-orange">05+</p>
            <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] mt-2 font-bold">Livros Publicados</p>
          </div>
          <div>
            <p className="text-5xl font-bold text-brand-orange">01</p>
            <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] mt-2 font-bold">Prêmio Funarte</p>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const ProjectCard: React.FC<{ project: Project; bgColor?: string }> = ({ project, bgColor = "bg-brand-brown" }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`card-iconist ${bgColor} p-8 flex flex-col h-full`}
  >
    <div className="rounded-[2rem] overflow-hidden aspect-[16/11] mb-8 relative">
      <img 
        src={project.image} 
        alt={project.title} 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="flex-1 flex flex-col">
      <div className="mb-6">
        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40 mb-2 block">
          {project.category === 'book' ? 'Livro' : project.category === 'design' ? 'Design' : project.category === 'video' ? 'Vídeo' : 'Camiseta'}
        </span>
        <h3 className="text-2xl font-bold uppercase tracking-tighter leading-none text-white">{project.title}</h3>
      </div>
      <p className="text-white/60 text-sm mb-10 line-clamp-2 font-medium leading-tight">{project.description}</p>
      <div className="mt-auto">
        <a 
          href={project.link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="btn-pill w-full"
        >
          {project.ctaText || "Ver Detalhes"}
        </a>
      </div>
    </div>
  </motion.div>
);

const Books = () => (
  <section id="books" className="section-padding bg-brand-beige">
    <div className="max-w-7xl mx-auto">
      <div className="mb-24">
        <h2 className="text-7xl md:text-8xl font-bold uppercase tracking-tighter text-black/10 mb-4">Publicações</h2>
        <h3 className="text-4xl font-bold uppercase tracking-tighter text-brand-orange">Meus Livros</h3>
      </div>

      <div className="mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {KIDS_BOOKS.map((book, idx) => (
            <ProjectCard key={book.id} project={book} bgColor={idx % 2 === 0 ? "bg-brand-brown" : "bg-brand-green"} />
          ))}
        </div>
      </div>

      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {TECH_BOOKS.map((book, idx) => (
            <ProjectCard key={book.id} project={book} bgColor={idx % 2 === 0 ? "bg-brand-green" : "bg-brand-brown"} />
          ))}
        </div>
      </div>
    </div>
  </section>
);

const YoutubeChannels = () => (
  <section id="youtube" className="section-padding bg-brand-green text-white">
    <div className="max-w-7xl mx-auto">
      <div className="mb-24">
        <h2 className="text-7xl md:text-8xl font-bold uppercase tracking-tighter text-white/5 mb-4">Streaming</h2>
        <h3 className="text-4xl font-bold uppercase tracking-tighter text-brand-orange">Canais do Youtube</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {YOUTUBE_CHANNELS.map((channel) => (
          <motion.a
            key={channel.id}
            href={channel.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="group block card-iconist bg-brand-brown p-8"
          >
            <div className="rounded-[2rem] overflow-hidden aspect-video mb-8 relative">
              <img 
                src={channel.image} 
                alt={channel.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-orange/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Youtube className="w-12 h-12 text-white" />
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold uppercase tracking-tighter mb-3 group-hover:text-brand-orange transition-colors">{channel.title}</h3>
              <p className="text-white/40 text-sm font-medium leading-tight">{channel.description}</p>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  </section>
);

const Portfolio = () => {
  const [filter, setFilter] = useState<'all' | 'shirt'>('all');
  
  const filteredProjects = filter === 'all' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="section-padding bg-brand-beige">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-6">
          <div>
            <h2 className="text-7xl md:text-8xl font-bold uppercase tracking-tighter text-black/5 mb-4">Produtos</h2>
            <h3 className="text-4xl font-bold uppercase tracking-tighter text-brand-orange">Outros Projetos</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {(['all', 'shirt'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                  filter === cat 
                    ? 'bg-brand-orange text-white' 
                    : 'bg-black/5 text-black/40 hover:bg-black/10'
                }`}
              >
                {cat === 'all' ? 'Todos' : 'Camisetas'}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project, idx) => (
              <ProjectCard key={project.id} project={project} bgColor={idx % 2 === 0 ? "bg-brand-green" : "bg-brand-brown"} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="section-padding bg-brand-green text-white">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-24">
        <div>
          <h2 className="text-7xl md:text-8xl font-bold uppercase tracking-tighter text-white/5 mb-4">Contato</h2>
          <h3 className="text-5xl md:text-6xl font-bold uppercase tracking-tighter text-brand-orange mb-12">Vamos criar algo <br />extraordinário.</h3>
          <p className="text-white/50 mb-16 text-lg font-medium leading-tight max-w-md">
            Estou sempre aberto a novos projetos, colaborações criativas ou apenas uma boa conversa sobre tecnologia e arte.
          </p>
          <div className="flex flex-col gap-8">
            <a href="mailto:edisilva64@gmail.com" className="flex items-center gap-6 group">
              <div className="w-16 h-16 rounded-full bg-brand-orange flex items-center justify-center text-white transition-all">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-1">Email</p>
                <p className="text-2xl font-bold uppercase tracking-tighter">edisilva64@gmail.com</p>
              </div>
            </a>
            <a href="tel:+5561995837775" className="flex items-center gap-6 group">
              <div className="w-16 h-16 rounded-full bg-brand-orange flex items-center justify-center text-white transition-all">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-1">Telefone</p>
                <p className="text-2xl font-bold uppercase tracking-tighter">(61) 99583-7775</p>
              </div>
            </a>
          </div>
        </div>
        
        <div className="flex flex-col justify-between">
          <div className="grid grid-cols-2 gap-4">
            {[
              { name: 'Youtube', icon: <Youtube />, href: 'https://youtube.com/@edisilva64' },
              { name: 'Instagram', icon: <Instagram />, href: 'https://instagram.com/edisilva1894' },
              { name: 'Blog', icon: <Globe />, href: 'https://fortecultural.wordpress.com' },
              { name: 'Loja', icon: <Shirt />, href: 'https://umapenca.com/fortecultural/' }
            ].map((social) => (
              <a 
                key={social.name}
                href={social.href} 
                target="_blank" 
                className="p-12 card-iconist bg-brand-brown flex flex-col items-center gap-4 hover:bg-brand-orange transition-all group"
              >
                <div className="text-white group-hover:scale-110 transition-transform">
                  {social.icon}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em]">{social.name}</span>
              </a>
            ))}
          </div>
          
          <div className="mt-24 pt-12 border-t border-white/10 text-center md:text-left">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
              © {new Date().getFullYear()} EdiSilva. Desenvolvido com foco em performance e design.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default function App() {
  return (
    <div className="selection:bg-emerald-200 selection:text-emerald-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Books />
        <Portfolio />
        <YoutubeChannels />
        <Contact />
      </main>
    </div>
  );
}
