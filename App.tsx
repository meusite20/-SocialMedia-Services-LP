import React, { useState, useEffect } from 'react';
import { 
  Store, 
  Scissors, 
  ShoppingBag, 
  Car, 
  Briefcase, 
  CheckCircle2, 
  Rocket, 
  Zap, 
  Clock, 
  Layout,
  Menu,
  X,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Quote
} from 'lucide-react';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Section } from './components/Section';
import { WHATSAPP_LINK, NAVIGATION_LINKS } from './constants';

// --- Subcomponents for specific sections ---

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 flex justify-between items-center">
        <div className="font-bold text-2xl text-brand-dark flex items-center gap-2">
          <Layout className="text-brand-accent" />
          <span>Social<span className="text-brand-accent">Post</span></span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAVIGATION_LINKS.map(link => (
            <a 
              key={link.href} 
              href={link.href} 
              className="text-gray-600 hover:text-brand-accent font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border-2 border-brand-accent text-brand-accent font-semibold rounded-full hover:bg-brand-accent hover:text-white transition-colors"
          >
            Fale Comigo
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-gray-700"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b shadow-lg p-4 flex flex-col gap-4 animate-fade-in">
           {NAVIGATION_LINKS.map(link => (
            <a 
              key={link.href} 
              href={link.href} 
              className="text-gray-700 font-medium py-2 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 px-4 md:px-8 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 text-center md:text-left z-10">
          <div className="inline-block px-3 py-1 bg-brand-accent/10 text-brand-accent text-sm font-semibold rounded-full mb-6">
            Solução para Pequenos Negócios
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark leading-tight mb-6">
            Postagens simples que ajudam seu negócio a <span className="text-brand-accent">vender mais</span>.
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg mx-auto md:mx-0">
            Criação de artes e textos profissionais para Instagram e Facebook com valor acessível.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <WhatsAppButton size="lg" />
          </div>
          <div className="mt-6 flex items-center justify-center md:justify-start gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-brand-accent"/> Sem contratos longos</span>
            <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-brand-accent"/> Entrega rápida</span>
          </div>
        </div>
        
        <div className="w-full md:w-1/2 relative">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl transform md:rotate-2 hover:rotate-0 transition-transform duration-500 bg-gray-100 group">
             {/* Substitua o src abaixo pelo link da sua imagem 3D hospedada */}
             <img 
              src="https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?auto=format&fit=crop&w=800&q=80" 
              alt="Personagem 3D Criador de Conteúdo" 
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent flex items-end p-8">
              <p className="text-white font-bold text-xl drop-shadow-lg">Seu feed profissional e atraente.</p>
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-accent/20 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl"></div>
        </div>
      </div>
    </section>
  );
};

const TargetAudienceSection: React.FC = () => {
  const audiences = [
    { icon: <Store className="w-8 h-8" />, label: "Lanchonetes", desc: "Divulgue cardápios e promoções" },
    { icon: <Scissors className="w-8 h-8" />, label: "Salões e Barbearias", desc: "Mostre cortes e agendamentos" },
    { icon: <ShoppingBag className="w-8 h-8" />, label: "Lojas de Roupas", desc: "Exiba coleções e ofertas" },
    { icon: <Car className="w-8 h-8" />, label: "Concessionárias", desc: "Destaque veículos e oportunidades" },
    { icon: <Briefcase className="w-8 h-8" />, label: "Empreendedores", desc: "Serviços autônomos e consultoria" },
  ];

  return (
    <Section id="target" alternate>
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Para quem é este serviço?</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Ideal para quem quer divulgar seu negócio sem complicação, mas não tem tempo ou habilidade para criar artes.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {audiences.map((item, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-brand-light rounded-full flex items-center justify-center text-brand-accent mb-4">
              {item.icon}
            </div>
            <h3 className="font-bold text-xl text-gray-800 mb-2">{item.label}</h3>
            <p className="text-gray-500 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

// --- Portfolio Carousel Component ---
const PortfolioCarousel: React.FC = () => {
  const slides = [
    {
      // Replace with your Burger Image URL
      url: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=1200&q=80",
      alt: "Exemplo Hamburgueria"
    },
    {
      // Replace with your Car Image URL
      url: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80",
      alt: "Exemplo Concessionária"
    },
    {
      // Replace with your Salon Image URL
      url: "https://images.unsplash.com/photo-1521590832896-4022adb13100?auto=format&fit=crop&w=1200&q=80",
      alt: "Exemplo Salão de Beleza"
    }
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative w-full aspect-video md:aspect-[16/9] bg-gray-100 rounded-2xl overflow-hidden shadow-2xl group border-4 border-white">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div 
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === current ? 'opacity-100' : 'opacity-0'}`}
        >
          <div className="absolute inset-0 bg-black/10"></div>
          <img 
            src={slide.url} 
            alt={slide.alt} 
            className="w-full h-full object-cover" 
          />
        </div>
      ))}
      
      {/* Dots Navigation */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-2 rounded-full transition-all duration-300 shadow-sm ${idx === current ? 'bg-white w-8' : 'bg-white/60 hover:bg-white w-2'}`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Manual Navigation (Optional, visible on hover) */}
      <button 
        onClick={() => setCurrent((curr) => (curr === 0 ? slides.length - 1 : curr - 1))}
        className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronLeft size={24} />
      </button>
      <button 
        onClick={() => setCurrent((curr) => (curr + 1) % slides.length)}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronRight size={24} />
      </button>
    </div>
  );
};

const WhatIDoSection: React.FC = () => {
  const services = [
    "Criação de postagens visualmente profissionais",
    "Artes + Legendas prontas para copiar e colar",
    "Conteúdo focado em atrair clientes reais",
    "Entrega rápida dos arquivos",
    "Suporte direto e fácil via WhatsApp"
  ];

  return (
    <Section id="services">
      <div className="flex flex-col md:flex-row gap-12 items-center">
        <div className="w-full md:w-1/2">
           <PortfolioCarousel />
           <p className="text-center text-xs text-gray-400 mt-4 italic">
             * Exemplos reais de artes criadas para clientes.
           </p>
        </div>

        <div className="w-full md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-6">O que eu faço por você</h2>
          <p className="text-lg text-gray-600 mb-8">
            Você foca no seu atendimento e nas vendas, e eu cuido de deixar suas redes sociais bonitas e atrativas.
          </p>
          <ul className="space-y-4">
            {services.map((service, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <div className="mt-1 min-w-[20px] text-brand-accent">
                  <CheckCircle2 size={20} />
                </div>
                <span className="text-gray-700 font-medium">{service}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <WhatsAppButton text="Quero saber como funciona" />
          </div>
        </div>
      </div>
    </Section>
  );
};

const BenefitsSection: React.FC = () => {
  const benefits = [
    { 
      Icon: Zap, 
      className: "text-yellow-500", 
      title: "Resultado Prático", 
      desc: "Posts feitos para chamar atenção e gerar desejo no seu cliente." 
    },
    { 
      Icon: Layout, 
      className: "text-blue-500", 
      title: "Ideal para Iniciantes", 
      desc: "Perfeito para quem está começando e não pode gastar com agências caras." 
    },
    { 
      Icon: Clock, 
      className: "text-green-500", 
      title: "Sem Burocracia", 
      desc: "Sem contratos complicados de fidelidade. Você contrata quando precisa." 
    },
    { 
      Icon: MessageCircle, 
      className: "text-purple-500", 
      title: "Comunicação Fácil", 
      desc: "Tudo tratado diretamente pelo WhatsApp, de forma ágil." 
    }
  ];

  return (
    <Section id="why-hire" alternate>
       <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Por que contratar?</h2>
        <p className="text-lg text-gray-600">Benefícios reais para o seu dia a dia.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {benefits.map((benefit, idx) => (
          <div key={idx} className="bg-white p-8 rounded-xl border-l-4 border-brand-accent shadow-sm flex items-start gap-4">
            <div className="p-3 bg-gray-50 rounded-lg">
              <benefit.Icon className={benefit.className} size={28} />
            </div>
            <div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h4>
              <p className="text-gray-600">{benefit.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      name: "Camila Santos",
      role: "Confeitaria Artesanal",
      text: "Eu não tinha tempo para criar conteúdo. Agora meu perfil está lindo e recebo elogios todos os dias. O melhor investimento!"
    },
    {
      name: "João Paulo",
      role: "Barbearia JP",
      text: "Profissionalismo total. As artes capturam exatamente a essência da minha barbearia. Agenda cheia graças à divulgação!"
    },
    {
      name: "Marcos Lima",
      role: "Loja de Eletrônicos",
      text: "Rápido, prático e com preço justo. As postagens de oferta trouxeram vários clientes novos para a loja."
    }
  ];

  return (
    <Section id="testimonials" alternate className="border-t border-gray-200">
       <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">O que dizem os clientes</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Veja como pequenos negócios estão se destacando com postagens profissionais.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, idx) => (
          <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col relative hover:-translate-y-1 transition-transform duration-300">
            <Quote className="text-brand-accent/20 absolute top-6 right-6" size={48} />
            <p className="text-gray-600 mb-6 italic relative z-10 leading-relaxed">"{t.text}"</p>
            <div className="mt-auto border-t border-gray-50 pt-4">
              <h4 className="font-bold text-gray-900">{t.name}</h4>
              <p className="text-sm text-brand-accent font-medium">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

const FinalCTASection: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-brand-dark relative overflow-hidden text-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#4b5563 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="relative z-10 max-w-3xl mx-auto">
        <Rocket className="w-16 h-16 text-brand-accent mx-auto mb-6" />
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Seu negócio precisa aparecer mais nas redes sociais
        </h2>
        <p className="text-xl text-gray-300 mb-10">
          Não deixe para depois. Comece a atrair mais clientes hoje mesmo com um investimento que cabe no seu bolso.
        </p>
        <WhatsAppButton size="lg" className="animate-pulse shadow-brand-accent/50 shadow-lg" />
        <p className="mt-6 text-sm text-gray-500">
          Resposta rápida em horário comercial.
        </p>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 py-8 text-center border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} SocialPost. Todos os direitos reservados.
        </p>
        <p className="text-gray-400 text-xs mt-2">
          Feito para impulsionar pequenos negócios.
        </p>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <div className="font-sans text-gray-900 antialiased selection:bg-brand-accent selection:text-white">
      <Header />
      <main>
        <HeroSection />
        <TargetAudienceSection />
        <WhatIDoSection />
        <BenefitsSection />
        <TestimonialsSection />
        <FinalCTASection />
      </main>
      <Footer />
    </div>
  );
};

export default App;