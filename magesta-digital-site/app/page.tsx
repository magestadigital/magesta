// src/app/page.tsx

"use client";

import { useState, useEffect, useRef } from 'react';
import { motion, useInView, useAnimation, useSpring, useTransform } from 'framer-motion';
import { 
  Users, BarChart3, Wallet, Clock, HelpCircle, Target, 
  ChevronDown, Star 
} from 'lucide-react';

// Componente para números animados (versão corrigida)
function AnimatedStat({ value, label, isPercent = false }: { value: number, label: string, isPercent?: boolean }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const spring = useSpring(0, { stiffness: 50, damping: 30 });
  const displayValue = useTransform(
    spring,
    (latest) => `${isPercent ? '' : '+'}${Math.round(latest)}${isPercent ? '%' : ''}`
  );

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, value, spring]);

  return (
    <div ref={ref} className="text-center">
      <motion.h3 className="text-4xl md:text-5xl font-bold text-white">
        {displayValue}
      </motion.h3>
      <p className="text-sm md:text-base text-gray-400 mt-1">{label}</p>
    </div>
  );
}

// Seção Hero
function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) controls.start("visible");
  }, [controls, isInView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } }
  };
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
  };

  // ATENÇÃO: COLOQUE SEU NÚMERO DE WHATSAPP AQUI
  const whatsappUrl = "https://api.whatsapp.com/send?phone=SEUNUMERODEWHATSAPP&text=Olá!%20Vim%20pelo%20site%20e%20quero%20transformar%20meu%20negócio.";

  return (
    <section ref={ref} className="relative bg-[#111111] w-full min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600 rounded-full filter blur-3xl animate-blob"></div>
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-indigo-600 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
      </div>
      <motion.div className="container mx-auto px-6 text-center z-10" variants={containerVariants} initial="hidden" animate={controls}>
        <motion.h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight" variants={itemVariants}>
          Transformamos <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-600">Cliques</span> em Clientes.
        </motion.h1>
        <motion.p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto" variants={itemVariants}>
          Chega de achismos. Criamos um fluxo constante de clientes para o seu negócio através de estratégias digitais validadas.
        </motion.p>
        <motion.div variants={itemVariants} className="mt-8">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-block bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-bold text-lg py-4 px-10 rounded-lg shadow-lg hover:scale-105 transform transition-transform duration-300 ease-in-out">
            Falar com um Estrategista
          </a>
        </motion.div>
        <motion.div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto" variants={itemVariants}>
          <AnimatedStat value={150} label="Clientes Atendidos" />
          <AnimatedStat value={200} label="Aumento em Faturamento (%)" />
          <AnimatedStat value={3} label="Anos de Experiência" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// Seção de Problemas
function ProblemsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const problems = [
    { icon: <Users size={36} className="text-purple-400"/>, title: "Clientes não aparecem", description: "Você fica esperando por indicações que nem sempre vêm e não tem controle sobre seu crescimento." },
    { icon: <BarChart3 size={36} className="text-purple-400"/>, title: "Redes Sociais Paradas", description: "Seu Instagram ou Facebook não gera engajamento e seus concorrentes estão na sua frente." },
    { icon: <Wallet size={36} className="text-purple-400"/>, title: "Dinheiro perdido em anúncios", description: "Você já tentou impulsionar posts, mas só perdeu dinheiro e não viu nenhum resultado real." },
    { icon: <Clock size={36} className="text-purple-400"/>, title: "Falta de Tempo", description: "Entre gerenciar seu negócio e atender clientes, não sobra tempo para pensar em marketing." },
    { icon: <HelpCircle size={36} className="text-purple-400"/>, title: "Não sabe como atrair", description: "Você sabe que precisa de marketing digital, mas não tem ideia de por onde começar ou o que fazer." },
    { icon: <Target size={36} className="text-purple-400"/>, title: "Sem controle dos resultados", description: "Você não sabe quantos clientes vieram do digital e qual foi o retorno real do seu investimento." }
  ];
  const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.5 } } };
  return (
    <section ref={ref} className="bg-[#111111] py-20 sm:py-32">
      <div className="container mx-auto px-6">
        <motion.div className="text-center" initial={{opacity: 0, y: 20}} animate={isInView ? {opacity: 1, y: 0} : {}} transition={{duration: 0.6}}>
          <h2 className="text-3xl md:text-5xl font-bold text-white">Sua empresa enfrenta algum desses <span className="text-purple-500">problemas</span>?</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Se você se identifica com um ou mais destes pontos, fique tranquilo. Nós existimos para resolvê-los.</p>
        </motion.div>
        <motion.div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
          {problems.map((problem, index) => (
            <motion.div key={index} className="bg-gray-900/50 p-8 rounded-lg border border-gray-800 hover:border-purple-600 hover:scale-105 transition-all duration-300" variants={itemVariants}>
              <div className="mb-4">{problem.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{problem.title}</h3>
              <p className="text-gray-400">{problem.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Seção do Método
function MethodSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });
    const steps = [
        { number: "01", title: "Diagnóstico e Estratégia", description: "Analisamos seu negócio, concorrentes e público-alvo para criar um plano de marketing personalizado e com metas claras." },
        { number: "02", title: "Execução e Atração", description: "Lançamos suas campanhas, otimizamos suas redes sociais e criamos conteúdo de valor para atrair as pessoas certas." },
        { number: "03", title: "Conversão e Vendas", description: "Direcionamos os leads qualificados para o seu WhatsApp ou site, prontos para comprar, com um processo otimizado." },
        { number: "04", title: "Análise e Otimização", description: "Monitoramos os resultados em tempo real e fazemos ajustes constantes para garantir o melhor retorno sobre seu investimento." }
    ];
    const itemVariants = (index: number) => ({
        hidden: { opacity: 0, x: index % 2 === 0 ? -100 : 100 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.8, type: 'spring' } }
    });
    return (
        <section ref={ref} className="bg-gray-900 py-20 sm:py-32">
            <div className="container mx-auto px-6">
                <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
                    <h2 className="text-3xl md:text-5xl font-bold text-white">Como funciona o nosso <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-600">Método</span></h2>
                    <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Um processo de 4 etapas, validado para transformar sua presença online em uma máquina de vendas.</p>
                </motion.div>
                <div className="relative max-w-2xl mx-auto">
                    <div className="absolute left-4 md:left-1/2 top-0 h-full w-0.5 bg-gray-700 md:-translate-x-1/2"></div>
                    {steps.map((step, index) => (
                        <motion.div key={index} className="relative pl-12 md:pl-0" variants={itemVariants(index)} initial="hidden" animate={isInView ? "visible" : "hidden"}>
                            <div className={`flex md:items-center mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                                <div className="md:w-1/2">
                                    <div className={`p-6 bg-gray-800 rounded-lg border border-gray-700 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                                        <h3 className="text-2xl font-bold text-purple-400 mb-1">{step.title}</h3>
                                        <p className="text-gray-300">{step.description}</p>
                                    </div>
                                </div>
                                <div className="absolute md:relative left-4 md:left-0 top-1/2 md:top-auto w-16 h-16 -translate-x-1/2 md:w-1/2 md:translate-x-0">
                                    <div className={`z-10 absolute left-0 top-1/2 -translate-y-1/2 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center w-16 h-16 rounded-full bg-gray-800 border-2 border-purple-500 text-white font-bold text-xl`}>
                                        {step.number}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// Seção de Resultados
function ResultsSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });
    return(
        <section ref={ref} className="bg-[#111111] py-20 sm:py-32">
            <div className="container mx-auto px-6 text-center">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
                    <h2 className="text-3xl md:text-5xl font-bold text-white">Nossos <span className="text-purple-500">resultados</span> falam por si</h2>
                </motion.div>
                <motion.div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8" initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.2, duration: 0.6 }}>
                    <div className="bg-gray-900/50 p-8 rounded-lg border border-gray-800"><AnimatedStat value={95} label="de Clientes Satisfeitos" isPercent={true} /></div>
                    <div className="bg-gradient-to-br from-purple-600 to-indigo-700 p-8 rounded-lg scale-105 shadow-2xl shadow-purple-900/40">
                         <h3 className="text-3xl md:text-4xl font-bold text-white">Até 200%</h3>
                         <p className="text-sm md:text-base text-purple-200 mt-1">de Aumento no Faturamento</p>
                    </div>
                    <div className="bg-gray-900/50 p-8 rounded-lg border border-gray-800">
                         <h3 className="text-3xl md:text-4xl font-bold text-white">15 dias</h3>
                         <p className="text-sm md:text-base text-gray-400 mt-1">para os Primeiros Resultados</p>
                    </div>
                </motion.div>
                <motion.div className="mt-20 max-w-3xl mx-auto" initial={{ opacity: 0, scale: 0.9 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.4, duration: 0.6 }}>
                    <div className="bg-gray-900 p-8 rounded-lg border border-gray-700">
                        <div className="flex justify-center mb-4 text-yellow-400">{[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" />)}</div>
                        <blockquote className="text-xl italic text-gray-300">"A Magestá Digital mudou o jogo para nós. Em 3 meses, nosso faturamento dobrou. Antes, a gente dependia de indicação. Hoje, o WhatsApp não para de tocar com clientes que vêm do Instagram."</blockquote>
                        <p className="mt-6 font-bold text-white">João D., Empresário</p>
                        <p className="text-sm text-gray-500">Palmas, TO</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

// Seção de FAQ
function FaqSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });
    const faqData = [
        { q: "Em quanto tempo vejo os primeiros resultados?", a: "Embora cada negócio seja único, muitos de nossos clientes começam a ver os primeiros resultados de leads e engajamento em cerca de 15 a 30 dias após o início das campanhas." },
        { q: "Qual o valor do investimento?", a: "Nossos planos são personalizados para a necessidade e o tamanho de cada negócio. O primeiro passo é a sessão de diagnóstico gratuita, onde entenderemos seus objetivos para montar uma proposta justa e com foco em ROI (Retorno sobre o Investimento)." },
        { q: "Preciso assinar um contrato de fidelidade?", a: "Não trabalhamos com contratos de fidelidade de longo prazo. Acreditamos que a parceria deve continuar pela satisfação com os resultados, não por uma obrigação contratual. Nossos acordos são mensais." },
        { q: "O que eu preciso fornecer para começarmos?", a: "Precisaremos dos acessos às suas redes sociais e contas de anúncio (se tiver), além de informações sobre seu negócio, público e objetivos. Nós guiamos você em todo o processo de forma simples e rápida." }
    ];
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    return (
        <section ref={ref} className="bg-gray-900 py-20 sm:py-32">
            <div className="container mx-auto px-6 max-w-3xl">
                <motion.div className="text-center mb-12" initial={{opacity: 0, y: 20}} animate={isInView ? {opacity: 1, y: 0} : {}} transition={{duration: 0.6}}>
                    <h2 className="text-3xl md:text-5xl font-bold text-white">Dúvidas Frequentes</h2>
                    <p className="mt-4 text-lg text-gray-400">Respostas diretas para as perguntas mais comuns.</p>
                </motion.div>
                <div className="space-y-4">
                    {faqData.map((faq, index) => (
                        <motion.div key={index} className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700" initial={{opacity: 0, x: -50}} animate={isInView ? {opacity: 1, x: 0} : {}} transition={{duration: 0.5, delay: index * 0.1}}>
                            <button onClick={() => setOpenIndex(openIndex === index ? null : index)} className="w-full flex justify-between items-center text-left p-6">
                                <span className="text-lg font-semibold text-white">{faq.q}</span>
                                <ChevronDown className={`text-purple-400 transform transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} />
                            </button>
                            <motion.div initial={{ height: 0 }} animate={{ height: openIndex === index ? 'auto' : 0 }} transition={{ duration: 0.3 }}>
                                <div className="px-6 pb-6 text-gray-300">{faq.a}</div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// Seção CTA Final
function CtaSection() {
    const whatsappUrl = "https://api.whatsapp.com/send?phone=SEUNUMERODEWHATSAPP&text=Olá!%20Estou%20pronto(a)%20para%20transformar%20meu%20negócio.";
    return (
        <section className="bg-[#111111] py-20 sm:py-32">
            <div className="container mx-auto px-6 text-center">
                 <h2 className="text-3xl md:text-5xl font-bold text-white">Pronto para transformar seu negócio?</h2>
                 <p className="mt-4 text-lg text-gray-400 max-w-xl mx-auto">Não perca mais tempo e clientes. Solicite uma proposta personalizada e sem compromisso.</p>
                 <div className="mt-8">
                     <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-block bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-bold text-lg py-4 px-10 rounded-lg shadow-lg hover:scale-105 transform transition-transform duration-300 ease-in-out">
                         Quero Vender Mais
                     </a>
                 </div>
            </div>
        </section>
    );
}

// Rodapé
function Footer() {
    return (
        <footer className="bg-gray-900 border-t border-gray-800 py-8">
            <div className="container mx-auto px-6 text-center text-gray-500">
                <h3 className="text-2xl font-bold text-white">Magestá Digital</h3>
                <p className="mt-2">Marketing digital focado em crescimento.</p>
                <p className="mt-4 text-sm">&copy; {new Date().getFullYear()} Magestá Digital. Todos os direitos reservados.</p>
            </div>
        </footer>
    );
}

// Componente principal que renderiza tudo
export default function Home() {
  return (
    <div className="bg-gray-900">
      <Hero />
      <ProblemsSection />
      <MethodSection />
      <ResultsSection />
      <FaqSection />
      <CtaSection />
      <Footer />
    </div>
  );
}
