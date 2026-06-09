import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  MapPin, Phone, Clock, Star, Heart, Shield, Home,
  ChevronDown, ArrowRight, Check, Menu, X, PawPrint
} from 'lucide-react'

// Registro do plugin ScrollTrigger
gsap.registerPlugin(ScrollTrigger)

// Custom Instagram Icon because brand icons are not exported in this version of lucide-react
function InstagramIcon({ size = 20, className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

// ── Constants & Configuration ──
// WhatsApp fictício representativo para BH, fácil de configurar
const WHATSAPP_NUMBER = '5531999999999'
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1%20Lorena%20e%20Gabriel!%20Gostaria%20de%20saber%20mais%20sobre%20a%20hospedagem%20na%20Petlores.`
const INSTAGRAM_URL = 'https://instagram.com/petlores'

// Imagens premium do Unsplash no clima Midnight Luxe
const HERO_IMAGE = 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=1920&q=80&fit=crop'
const PHILOSOPHY_IMAGE = 'https://images.unsplash.com/photo-1537151608828-ea2b117b6281?w=1920&q=80&fit=crop'

const reviews = [
  {
    name: 'Cláudia Lopes B. B. L. Lucio',
    rating: 5,
    text: 'Se pudesse daria 10 estrelas! A Lorena foi de um cuidado, carinho, responsabilidade e competência extrema com meus 2 gatos, que, de início, nem receberam ela tão bem... mas ela, com todo jeito de quem ama o que faz, ganhou a confiança.',
    pet: 'Gatinhos 🐱',
    time: '3 meses atrás',
  },
  {
    name: 'Gisela Vilte',
    rating: 5,
    text: 'Lore e Gabriel cuidaram muito bem do Athos por várias semanas. Foram sempre muito gentis e atenciosos, e durante todo o tempo enviavam vídeos para sabermos como ele estava. Com muita paciência e carinho cuidaram do meu pet. Além disso!',
    pet: 'Athos 🐕',
    time: '4 meses atrás',
  },
  {
    name: 'Laura Gomes',
    rating: 5,
    text: 'O MELHOR hotelzinho de BH e região!! Só tenho elogios. Lorena e Gabriel são pessoas incríveis e com um carinho enorme pelos animais. Sempre deixo meus cachorrinhos com ela e posso confiar de olhos fechados.',
    pet: 'Cachorrinhos 🐕🐕',
    time: '4 meses atrás',
  },
]

const protocols = [
  {
    step: '01',
    title: 'Triagem & Entrevista',
    desc: 'Compreendemos a personalidade, a rotina alimentar e de saúde de cada cão ou gatinho antes da hospedagem para garantir uma adaptação tranquila.',
    color: '#14141C',
    canvas: 'circles',
  },
  {
    step: '02',
    title: 'Integração & Rotina Familiar',
    desc: 'Seu pet é integrado à nossa família. Respeitamos o ritmo de cada animal com passeios, gasto de energia e supervisão 24h por Lorena e Gabriel.',
    color: '#1C1C24',
    canvas: 'scan',
  },
  {
    step: '03',
    title: 'Conexão Transparente',
    desc: 'Sua paz de espírito é nossa prioridade. Enviamos atualizações frequentes com fotos, vídeos e relatórios diários de comportamento via WhatsApp.',
    color: '#24242E',
    canvas: 'wave',
  },
]

const plans = [
  {
    name: 'Estadia Curta',
    emoji: '🍂',
    description: 'Perfeito para fins de semana ou compromissos rápidos',
    features: ['Hospedagem em ambiente familiar', 'Supervisão integral de Lorena e Gabriel', 'Respeito ao cronograma alimentar', 'Atualizações diárias por foto'],
    cta: 'Agendar diárias',
    highlight: false,
  },
  {
    name: 'Hospedagem Premium',
    emoji: '⚜️',
    description: 'Para viagens longas com tranquilidade total',
    features: ['Tudo da estadia curta', 'Envio frequente de fotos e vídeos', 'Rotina de exercícios e passeios', 'Grooming básico incluído', 'Suporte veterinário parceiro 24h'],
    cta: 'Conversar via WhatsApp',
    highlight: true,
  },
  {
    name: 'Day Care / Creche',
    emoji: '☀️',
    description: 'Socialização e gasto de energia diário',
    features: ['Atividades recreativas diárias', 'Socialização assistida e segura', 'Área de descanso climatizada', 'Banho mensal (nos planos recorrentes)'],
    cta: 'Consultar vagas',
    highlight: false,
  },
]

// ── Navbar component ("A Ilha Flutuante") ──
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#cuidados', label: 'Diferenciais' },
    { href: '#metodo', label: 'Nosso Método' },
    { href: '#depoimentos', label: 'Avaliações' },
    { href: '#estadias', label: 'Hospedagem' },
  ]

  return (
    <header
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-[calc(100%-2rem)] max-w-4xl
        ${scrolled
          ? 'bg-primary/80 backdrop-blur-xl border border-accent/20 shadow-xl shadow-primary/30'
          : 'bg-transparent border border-white/10'
        }
        rounded-full px-6 py-3`}
    >
      <nav className="flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-500
            ${scrolled ? 'bg-accent' : 'bg-white/20'}`}>
            <PawPrint size={16} className={scrolled ? 'text-primary' : 'text-accent'} />
          </div>
          <span className={`font-sans font-bold text-sm tracking-widest uppercase transition-colors duration-500
            ${scrolled ? 'text-accent' : 'text-white'}`}>
            Petlores
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={`link-lift font-sans text-xs font-semibold tracking-wider uppercase transition-colors duration-500
                ${scrolled ? 'text-white/80 hover:text-accent' : 'text-white/70 hover:text-white'}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          id="nav-cta-btn"
          className="btn-magnetic hidden md:flex items-center gap-2 bg-accent text-primary text-xs font-bold tracking-widest uppercase
            px-5 py-2.5 rounded-full shadow-lg shadow-accent/20"
        >
          <span className="relative z-10">Agendar Estadia</span>
          <span className="btn-bg bg-accent-light rounded-full" />
        </a>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden p-2 rounded-full text-accent transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 mt-2 bg-primary border border-accent/20
          rounded-3xl shadow-2xl p-6 flex flex-col gap-4">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-white/85 font-semibold text-sm hover:text-accent tracking-wider uppercase transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-magnetic flex items-center justify-center gap-2 bg-accent text-primary
              font-bold text-xs tracking-widest uppercase py-3.5 rounded-full mt-2"
          >
            <span className="relative z-10">Falar com Lorena & Gabriel</span>
            <span className="btn-bg bg-accent-light rounded-full" />
          </a>
        </div>
      )}
    </header>
  )
}

// ── Hero component ("A Cena de Abertura") ──
function Hero() {
  const heroRef = useRef(null)
  const headlineRef = useRef(null)
  const dramaRef = useRef(null)
  const subRef = useRef(null)
  const ctaRef = useRef(null)
  const scrollRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 })

      tl.from(headlineRef.current, {
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out'
      })
      .from(dramaRef.current, {
        y: 40, opacity: 0, duration: 1.0, ease: 'power3.out'
      }, '-=0.5')
      .from(subRef.current, {
        y: 20, opacity: 0, duration: 0.7, ease: 'power3.out'
      }, '-=0.6')
      .from(ctaRef.current, {
        y: 15, opacity: 0, duration: 0.6, ease: 'power3.out'
      }, '-=0.4')
      .from(scrollRef.current, {
        opacity: 0, duration: 0.5, ease: 'power2.out'
      }, '-=0.2')

    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={heroRef} id="hero" className="relative h-dvh min-h-[620px] flex items-end overflow-hidden">
      {/* Background image */}
      <img
        src={HERO_IMAGE}
        alt="Pet hospedado com todo luxo e carinho"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
        loading="eager"
      />
      {/* Gradient overlay - Midnight Luxe */}
      <div className="hero-overlay absolute inset-0" />

      {/* Content - pushed to bottom-left third */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-24 md:pb-28">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/40 backdrop-blur-md border border-accent/20
            rounded-full px-4 py-1.5 mb-6">
            <div className="w-2 h-2 rounded-full bg-accent pulse-dot" />
            <span className="font-mono-custom text-[10px] text-accent font-medium tracking-widest uppercase">
              Ouro Preto, Belo Horizonte — ⭐ 5.0 · 133 avaliações
            </span>
          </div>

          {/* Headline */}
          <h1 ref={headlineRef} className="font-sans font-bold text-white text-3xl md:text-5xl lg:text-[3.5rem]
            leading-tight tracking-tight mb-2">
            O amor de uma família encontra a
          </h1>
          <p ref={dramaRef} className="font-drama text-accent text-5xl md:text-7xl lg:text-[6.5rem]
            leading-none mb-6 -mt-1 select-none">
            Confiança absoluta.
          </p>

          {/* Sub */}
          <p ref={subRef} className="text-white/70 text-sm md:text-base leading-relaxed mb-8 max-w-lg">
            Hospedagem e hotel familiar para pets em Belo Horizonte. A **Tia Lorena** e o **Tio Gabriel** 
            cuidam com carinho individualizado e enviam atualizações constantes por fotos e vídeos.
          </p>

          {/* CTA */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              id="hero-cta-btn"
              className="btn-magnetic inline-flex items-center justify-center gap-2 bg-accent text-primary
                font-bold text-xs tracking-widest uppercase px-8 py-4 rounded-full shadow-xl shadow-accent/10"
            >
              <span className="relative z-10 flex items-center gap-2">
                Conhecer a Petlores
                <ArrowRight size={14} />
              </span>
              <span className="btn-bg bg-accent-light rounded-full" />
            </a>
            <a
              href="#depoimentos"
              className="inline-flex items-center justify-center gap-2 bg-white/5 backdrop-blur-sm
                text-white border border-white/10 font-semibold text-xs tracking-wider uppercase px-8 py-4 rounded-full
                hover:bg-white/10 transition-all duration-300"
            >
              Avaliações de Tutores
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div ref={scrollRef} className="absolute bottom-8 right-8 md:right-12 flex flex-col items-center gap-2">
        <span className="font-mono-custom text-[9px] text-accent/50 tracking-widest rotate-90 -mr-8 uppercase">scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-accent/50 to-transparent" />
        <ChevronDown size={14} className="text-accent/40 animate-bounce" />
      </div>
    </section>
  )
}

// ── Features components ──

// Card 1 - Diagnostic Shuffler (Cuidado Afetivo)
function ShufflerCard() {
  const items = [
    { icon: '🏡', label: 'Rotina Sem Gaiolas', sub: 'Livre e acolhedor' },
    { icon: '🍗', label: 'Dieta Personalizada', sub: 'Seguimos sua receita' },
    { icon: '🎾', label: 'Gasto de Energia', sub: 'Brincadeiras e passeios' },
  ]
  const [list, setList] = useState(items)

  useEffect(() => {
    const interval = setInterval(() => {
      setList(prev => {
        const next = [...prev]
        next.unshift(next.pop())
        return next
      })
    }, 3200)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="card-surface-light p-8 flex flex-col gap-5 h-full min-h-[340px] hover:border-accent/30 transition-colors duration-300">
      <div className="flex items-center gap-2.5 mb-1">
        <Home size={18} className="text-accent" />
        <span className="font-sans font-bold text-primary text-sm tracking-wide">Cuidado Individual</span>
      </div>
      <p className="text-slate/75 text-xs md:text-sm leading-relaxed">
        Não usamos baias ou gaiolas. Seu cão ou gatinho vive solto e se integra ao nosso ambiente familiar com liberdade total.
      </p>
      <div className="relative flex-1 flex flex-col gap-2 mt-2 justify-center">
        {list.map((item, i) => (
          <div
            key={item.label}
            className="shuffle-card flex items-center gap-3 bg-primary/[0.02] border border-primary/5
              rounded-2xl px-4 py-3.5"
            style={{ 
              opacity: 1 - i * 0.25, 
              transform: `scale(${1 - i * 0.05}) translateY(${i * 4}px)`,
              zIndex: 10 - i 
            }}
          >
            <span className="text-2xl">{item.icon}</span>
            <div className="text-left">
              <p className="font-sans font-bold text-primary text-xs tracking-wide leading-none">{item.label}</p>
              <p className="font-mono-custom text-[10px] text-slate/50 mt-1">{item.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Card 2 - Telemetry Typewriter (Fotos e Vídeos)
function TypewriterCard() {
  const messages = [
    '📸 Athos tirando uma soneca pós-passeio.',
    '🎾 Hora de correr no quintal com o Tio Gabriel!',
    '🍗 Almoço devorado! Tudo certinho por aqui.',
    '💖 Gatinhos da Cláudia ganhando muito carinho.',
    '✨ Todos os aumiguinhos seguros e recolhidos!',
    '🌙 Hora de dormir — tudo sob controle na Petlores.',
  ]
  const [msgIndex, setMsgIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    const full = messages[msgIndex]
    if (charIndex < full.length) {
      const timeout = setTimeout(() => {
        setDisplayed(full.slice(0, charIndex + 1))
        setCharIndex(c => c + 1)
      }, 50)
      return () => clearTimeout(timeout)
    } else {
      const timeout = setTimeout(() => {
        setMsgIndex(i => (i + 1) % messages.length)
        setDisplayed('')
        setCharIndex(0)
      }, 2500)
      return () => clearTimeout(timeout)
    }
  }, [charIndex, msgIndex])

  return (
    <div className="card-surface-light p-8 flex flex-col gap-5 h-full min-h-[340px] hover:border-accent/30 transition-colors duration-300">
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2.5">
          <Heart size={18} className="text-accent" />
          <span className="font-sans font-bold text-primary text-sm tracking-wide">Atualizações Constantes</span>
        </div>
        <div className="flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 rounded-full px-2 py-0.5">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-dot" />
          <span className="font-mono-custom text-[9px] text-green-700 uppercase tracking-widest font-semibold">Feed</span>
        </div>
      </div>
      <p className="text-slate/75 text-xs md:text-sm leading-relaxed">
        Viaje com a mente em paz. A Tia Lorena envia atualizações contínuas em tempo real no seu WhatsApp para você matar a saudade.
      </p>
      <div className="flex-1 bg-primary/[0.02] border border-primary/5 rounded-2xl p-4 mt-2 flex flex-col justify-between">
        <div className="font-mono-custom text-xs text-primary leading-relaxed min-h-[3.5rem] text-left">
          {displayed}
          <span className="cursor-blink text-accent font-bold">|</span>
        </div>
        <div className="flex items-center gap-2.5 mt-4 pt-3.5 border-t border-primary/5">
          <div className="w-7 h-7 rounded-full bg-accent/20 flex items-center justify-center text-[10px] font-bold text-accent">TL</div>
          <div className="text-left">
            <p className="font-mono-custom text-[10px] text-primary font-bold">Tia Lorena</p>
            <p className="font-mono-custom text-[8px] text-slate/40 uppercase tracking-widest">Co-fundadora</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// Card 3 - Scheduler (Agendamento & Local)
function SchedulerCard() {
  const days = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
  const [activeDay, setActiveDay] = useState(null)
  const [cursorPos, setCursorPos] = useState(0)
  const [phase, setPhase] = useState('moving') // moving | clicking | saving | done

  useEffect(() => {
    const targets = [1, 4, 5, 2, 6]
    let step = 0

    const run = () => {
      if (step >= targets.length) { step = 0; setActiveDay(null); }
      const target = targets[step]
      setPhase('moving')
      setCursorPos(target)
      setTimeout(() => {
        setPhase('clicking')
        setActiveDay(target)
        setTimeout(() => {
          setPhase('saving')
          setTimeout(() => {
            setPhase('done')
            step++
            setTimeout(run, 1000)
          }, 600)
        }, 400)
      }, 800)
    }

    const timer = setTimeout(run, 600)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="card-surface-light p-8 flex flex-col gap-5 h-full min-h-[340px] hover:border-accent/30 transition-colors duration-300">
      <div className="flex items-center gap-2.5 mb-1">
        <MapPin size={18} className="text-accent" />
        <span className="font-sans font-bold text-primary text-sm tracking-wide">Hospedagem Exclusiva</span>
      </div>
      <p className="text-slate/75 text-xs md:text-sm leading-relaxed">
        Vagas estritamente limitadas para cães e gatos em Ouro Preto, BH. Cuidado focado, de alta qualidade e com segurança total.
      </p>
      <div className="flex-1 flex flex-col gap-3 mt-1 justify-center">
        <p className="font-mono-custom text-[10px] text-slate/50 tracking-wider uppercase">Simulação de Reservas</p>
        <div className="grid grid-cols-7 gap-1">
          {days.map((d, i) => (
            <div
              key={i}
              className={`aspect-square rounded-xl flex flex-col items-center justify-center gap-0.5 text-[10px]
                font-mono-custom transition-all duration-300 cursor-pointer
                ${activeDay === i
                  ? 'bg-accent text-primary shadow-lg shadow-accent/20 scale-95 font-bold'
                  : 'bg-primary/[0.02] text-slate/60 border border-primary/5'
                }
                ${cursorPos === i && phase !== 'done' ? 'ring-2 ring-accent/40 ring-offset-1 scale-95' : ''}`}
            >
              <span>{d}</span>
            </div>
          ))}
        </div>
        <div className={`flex items-center justify-center gap-2 mt-1 rounded-xl py-2.5 font-mono-custom text-[10px] tracking-wider uppercase
          transition-all duration-500 font-bold
          ${phase === 'saving' || phase === 'done' ? 'bg-accent text-primary scale-95 shadow-md' : 'bg-primary/[0.02] text-slate/50'}`}>
          {phase === 'saving' || phase === 'done' ? (
            <><Check size={12} /> Hospedagem Reservada!</>
          ) : (
            <>Selecionando Vaga</>
          )}
        </div>
        <a 
          href="https://maps.google.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-center font-mono-custom text-[10px] text-accent font-semibold hover:underline mt-1 uppercase tracking-widest"
        >
          Ouro Preto, BH → Ver no Mapa
        </a>
      </div>
    </div>
  )
}

function Features() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const cardsRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current.children, {
        y: 25, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: titleRef.current, start: 'top 80%' }
      })
      gsap.from(cardsRef.current.children, {
        y: 45, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: cardsRef.current, start: 'top 75%' }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="cuidados" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div ref={titleRef} className="text-center mb-16 md:mb-20">
          <span className="font-mono-custom text-[10px] text-accent tracking-widest uppercase font-semibold">
            — Por que a Petlores —
          </span>
          <h2 className="font-sans font-bold text-primary text-3xl md:text-5xl mt-3 tracking-tight">
            Hospitalidade e cuidado afetivo.
            <span className="block font-drama text-accent text-4xl md:text-6xl mt-2 font-normal">
              Como deve ser.
            </span>
          </h2>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ShufflerCard />
          <TypewriterCard />
          <SchedulerCard />
        </div>
      </div>
    </section>
  )
}

// ── Philosophy component ("O Manifesto") ──
function Philosophy() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.phil-word', {
        y: 20, opacity: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out',
        scrollTrigger: { trigger: textRef.current, start: 'top 75%' }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const line1 = 'A maioria das hospedagens tradicionais foca em: gaiolas, baias e rotinas frias.'.split(' ')
  const line2 = 'Nós focamos em: afeto genuíno, paciência de quem ama o que faz e acolhimento familiar.'.split(' ')

  return (
    <section ref={sectionRef} className="relative py-28 md:py-40 overflow-hidden bg-primary">
      {/* Texture background */}
      <div className="absolute inset-0 opacity-10">
        <img
          src={PHILOSOPHY_IMAGE}
          alt=""
          className="w-full h-full object-cover parallax-bg"
          aria-hidden="true"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-primary/95 to-dark/95" />

      <div ref={textRef} className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center">
        {/* Line 1 */}
        <p className="font-sans text-white/50 text-base md:text-xl mb-8 leading-relaxed max-w-3xl mx-auto">
          {line1.map((word, i) => (
            <span key={i} className="phil-word inline-block mr-[0.3em]">{word}</span>
          ))}
        </p>

        {/* Line 2 */}
        <p className="font-drama text-white text-3xl md:text-5xl lg:text-6xl leading-tight max-w-4xl mx-auto">
          {line2.map((word, i) => {
            const isAccent = word.includes('afeto') || word.includes('paciência') || word.includes('acolhimento') || word.includes('familiar.')
            return (
              <span
                key={i}
                className={`phil-word inline-block mr-[0.25em] ${isAccent ? 'text-accent' : ''}`}
              >
                {word}
              </span>
            )
          })}
        </p>

        {/* Rating and Social Proof */}
        <div className="flex flex-col items-center justify-center gap-3 mt-14">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} className="star-filled" />
            ))}
          </div>
          <span className="font-mono-custom text-accent text-xs tracking-wider uppercase font-semibold">
            Nota 5.0 estrelas no Google Maps baseada em 133 avaliações
          </span>
        </div>
      </div>
    </section>
  )
}

// ── Protocol / Sticky Stacking Section ──

// Canvas / SVG Animation components
function CirclesCanvas() {
  return (
    <svg viewBox="0 0 120 120" className="w-24 h-24 text-accent opacity-20">
      <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="1" className="rotate-slow" style={{ transformOrigin: '60px 60px' }} />
      <circle cx="60" cy="60" r="38" fill="none" stroke="currentColor" strokeWidth="1.2" className="rotate-slow" style={{ transformOrigin: '60px 60px', animationDirection: 'reverse', animationDuration: '9s' }} />
      <circle cx="60" cy="60" r="24" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="5" fill="currentColor" />
    </svg>
  )
}

function ScanCanvas() {
  return (
    <svg viewBox="0 0 140 90" className="w-32 h-24 text-accent opacity-25">
      {[...Array(6)].map((_, row) =>
        [...Array(8)].map((_, col) => (
          <circle key={`${row}-${col}`} cx={col * 16 + 14} cy={row * 14 + 10} r="2.5"
            fill="currentColor" opacity="0.3" />
        ))
      )}
      <rect x="5" y="0" width="130" height="4" fill="url(#scan-grad)" className="scan-line" />
      <defs>
        <linearGradient id="scan-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C9A84C" stopOpacity="0" />
          <stop offset="50%" stopColor="#C9A84C" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#C9A84C" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function WaveCanvas() {
  return (
    <svg viewBox="0 0 160 80" className="w-40 h-20 text-accent opacity-25">
      <path
        d="M0,40 C15,10 30,70 45,40 C60,10 75,70 90,40 C105,10 120,70 135,40 C150,10 160,40 160,40"
        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
        strokeDasharray="400" strokeDashoffset="400"
        style={{ animation: 'wave-path 3s ease forwards infinite' }}
      />
    </svg>
  )
}

function Protocol() {
  const containerRef = useRef(null)
  const cardsRef = useRef([])
  cardsRef.current = []

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el)
    }
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current
      cards.forEach((card, index) => {
        if (index === cards.length - 1) return

        const nextCard = cards[index + 1]

        gsap.to(card, {
          scale: 0.9,
          filter: 'blur(12px)',
          opacity: 0.5,
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 85%',
            end: 'top 15%',
            scrub: true,
          }
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} id="metodo" className="bg-primary text-white">
      {/* Intro sticky-friendly header */}
      <div className="max-w-7xl mx-auto px-6 pt-24 text-center">
        <span className="font-mono-custom text-[10px] text-accent tracking-widest uppercase font-semibold">
          — Nosso Método —
        </span>
        <h2 className="font-sans font-bold text-white text-3xl md:text-5xl mt-3 tracking-tight">
          Hospedar é criar um lar temporário.
          <span className="block font-drama text-accent text-4xl md:text-5xl mt-2 font-normal">
            Três passos do nosso protocolo.
          </span>
        </h2>
      </div>

      <div className="mt-12">
        {protocols.map((p, i) => (
          <div
            key={p.step}
            ref={addToRefs}
            className="h-screen w-full flex items-center justify-center sticky top-0 px-4 md:px-6"
          >
            <div 
              className="w-full max-w-4xl h-[70vh] rounded-[2.5rem] p-8 md:p-14 flex flex-col justify-between relative overflow-hidden"
              style={{ backgroundColor: p.color, border: '1px solid rgba(201,168,76,0.1)' }}
            >
              {/* Decorative animation SVG */}
              <div className="absolute top-8 right-8">
                {i === 0 && <CirclesCanvas />}
                {i === 1 && <ScanCanvas />}
                {i === 2 && <WaveCanvas />}
              </div>

              {/* Step number */}
              <span className="font-mono-custom text-accent/35 text-5xl md:text-7xl font-light">{p.step}</span>

              {/* Title & Desc */}
              <div className="max-w-xl text-left">
                <h3 className="font-sans font-bold text-white text-2xl md:text-3.5xl tracking-tight mb-4">{p.title}</h3>
                <p className="text-white/70 text-sm md:text-base leading-relaxed">{p.desc}</p>
              </div>

              {/* Small status indicator */}
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-accent pulse-dot" />
                <span className="font-mono-custom text-[9px] text-accent/60 uppercase tracking-widest">Protocolo de Confiança</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ── Reviews Section (Avaliações do Google) ──
function Reviews() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.review-item', {
        y: 40, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="depoimentos" className="section-padding bg-background text-primary">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16 md:mb-20">
          <span className="font-mono-custom text-[10px] text-accent tracking-widest uppercase font-semibold">
            — Depoimentos reais —
          </span>
          <h2 className="font-sans font-bold text-primary text-3xl md:text-5xl mt-3 tracking-tight">
            Amor compartilhado por
            <span className="block font-drama text-accent text-4xl md:text-6xl mt-2 font-normal">
              tutores da região de BH.
            </span>
          </h2>
        </div>

        {/* Rating and stars overview */}
        <div className="flex justify-center mb-14">
          <div className="inline-flex items-center gap-3 bg-white border border-primary/5 shadow-md rounded-full px-6 py-3">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={15} className="star-filled" />
              ))}
            </div>
            <span className="font-mono-custom text-primary/80 text-xs font-semibold">
              Nota 5.0 baseada em 133 avaliações no Google Maps
            </span>
          </div>
        </div>

        {/* Grid of reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div 
              key={i} 
              className="review-item bg-white border border-primary/5 rounded-[2rem] p-8 flex flex-col justify-between gap-6 shadow-sm hover:shadow-md transition-all duration-300"
            >
              {/* Top: Stars */}
              <div className="flex gap-0.5 text-left">
                {[...Array(r.rating)].map((_, j) => (
                  <Star key={j} size={13} className="star-filled" />
                ))}
              </div>
              
              {/* Mid: Content */}
              <p className="text-slate/80 text-sm leading-relaxed text-left flex-1 font-sans">
                "{r.text}"
              </p>
              
              {/* Bot: Author Info */}
              <div className="flex items-center justify-between pt-4 border-t border-primary/5">
                <div className="text-left">
                  <p className="font-sans font-bold text-primary text-xs leading-none tracking-wide">{r.name}</p>
                  <p className="font-mono-custom text-slate/40 text-[9px] mt-1">{r.pet}</p>
                </div>
                <span className="font-mono-custom text-slate/40 text-[9px] uppercase tracking-wider">{r.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Plans / Pricing component ──
function Pricing() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.plan-card', {
        y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="estadias" className="section-padding bg-background text-primary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <span className="font-mono-custom text-[10px] text-accent tracking-widest uppercase font-semibold">
            — Opções de Hospedagem —
          </span>
          <h2 className="font-sans font-bold text-primary text-3xl md:text-5xl mt-3 tracking-tight">
            Ambiente exclusivo para
            <span className="block font-drama text-accent text-4xl md:text-6xl mt-2 font-normal">
              estadias sob medida.
            </span>
          </h2>
          <p className="text-slate/60 mt-4 max-w-lg mx-auto text-xs md:text-sm">
            Consulte valores e datas disponíveis. Adaptamos a rotina e os passeios para atender às necessidades específicas do seu pet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`plan-card relative overflow-hidden rounded-[2.5rem] p-8 flex flex-col justify-between gap-6 transition-all duration-300 border
                ${plan.highlight
                  ? 'bg-primary text-white border-accent/20 shadow-2xl scale-105'
                  : 'bg-white text-primary border-primary/5 shadow-sm hover:shadow-md'
                }`}
            >
              {plan.highlight && (
                <div className="absolute top-4 right-4 bg-accent text-primary text-[9px] font-mono-custom font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  Recomendado
                </div>
              )}

              <div>
                <span className="text-3.5xl">{plan.emoji}</span>
                <h3 className={`font-sans font-bold text-xl mt-3 tracking-wide ${plan.highlight ? 'text-accent' : 'text-primary'}`}>
                  {plan.name}
                </h3>
                <p className={`text-xs mt-1 leading-relaxed ${plan.highlight ? 'text-white/60' : 'text-slate/50'}`}>
                  {plan.description}
                </p>
              </div>

              <ul className="flex flex-col gap-3 flex-1 my-4">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2.5">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5
                      ${plan.highlight ? 'bg-accent/20' : 'bg-accent/10'}`}>
                      <Check size={11} className="text-accent" />
                    </div>
                    <span className={`text-xs ${plan.highlight ? 'text-white/80' : 'text-slate/75'}`}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                id={`plan-cta-${i}`}
                className={`btn-magnetic flex items-center justify-center gap-2 font-bold text-[10px] tracking-widest uppercase py-3.5
                  rounded-full transition-all duration-300
                  ${plan.highlight
                    ? 'bg-accent text-primary shadow-lg shadow-accent/10'
                    : 'bg-primary text-white'
                  }`}
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  {plan.cta}
                  <ArrowRight size={12} />
                </span>
                <span className={`btn-bg ${plan.highlight ? 'bg-accent-light' : 'bg-primary'} rounded-full`} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Contact & Location section ──
function Contact() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-content', {
        y: 35, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="contato" className="section-padding bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="contact-content bg-primary rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden border border-accent/10 shadow-2xl shadow-primary/20">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Contact Info */}
            <div className="p-8 md:p-14 flex flex-col justify-between gap-8 text-left">
              <div>
                <span className="font-mono-custom text-accent text-xs tracking-widest uppercase font-semibold">
                  — Contato —
                </span>
                <h2 className="font-sans font-bold text-white text-3xl md:text-4xl mt-3 leading-tight tracking-tight">
                  Agende uma visita
                  <span className="block font-drama text-accent text-4xl md:text-5xl font-normal mt-1 leading-none">
                    e traga seu pet.
                  </span>
                </h2>
                <p className="text-white/60 text-xs md:text-sm mt-4 leading-relaxed">
                  Lorena e Gabriel estão prontos para receber seu cão ou gatinho em Ouro Preto, BH. Entre em contato para alinhar detalhes de hospedagem.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 border border-white/5">
                    <MapPin size={14} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-sans font-bold text-white text-xs tracking-wide">Endereço</p>
                    <p className="text-white/60 text-xs mt-0.5 leading-relaxed">
                      Rua Antônio Marzinetti, 100 - Ouro Preto<br />
                      Belo Horizonte - MG, 31320-370
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 border border-white/5">
                    <Phone size={14} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-sans font-bold text-white text-xs tracking-wide">Fale Conosco</p>
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                      className="text-white/60 text-xs mt-0.5 block hover:text-accent transition-colors">
                      Enviar Mensagem via WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 border border-white/5">
                    <Clock size={14} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-sans font-bold text-white text-xs tracking-wide">Horário de Funcionamento</p>
                    <p className="text-white/60 text-xs mt-0.5">Aberto diariamente das 08h às 18h</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 border border-white/5">
                    <InstagramIcon size={14} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-sans font-bold text-white text-xs tracking-wide">Instagram</p>
                    <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
                      className="text-white/60 text-xs mt-0.5 block hover:text-accent transition-colors">
                      @petlores
                    </a>
                  </div>
                </div>
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-cta-btn"
                className="btn-magnetic inline-flex items-center justify-center gap-2 bg-accent text-primary
                  font-bold text-xs tracking-widest uppercase px-8 py-4 rounded-full shadow-xl shadow-accent/15"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Chamar no WhatsApp
                  <ArrowRight size={14} />
                </span>
                <span className="btn-bg bg-accent-light rounded-full" />
              </a>
            </div>

            {/* Static visual representation of map/exterior */}
            <div className="relative h-72 md:h-auto overflow-hidden bg-dark/40 flex items-center justify-center">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3752.1793740924974!2d-43.9926487!3d-19.8746777!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c86b245229cf%3A0xa1ea1be0ffcd5eb1!2sRua%20Ant%C3%B4nio%20Marzinetti%2C%20100%20-%20Ouro%20Preto%2C%20Belo%20Horizonte%20-%20MG%2C%2031320-370!5e0!3m2!1spt!2sbr!4v1717960000000!5m2!1spt!2sbr"
                width="100%" height="100%"
                style={{ border: 0, minHeight: '100%', filter: 'invert(90%) hue-rotate(180deg) saturate(60%) contrast(90%)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de localização Petlores"
              />
              <div className="absolute inset-0 pointer-events-none border-l border-white/5 bg-gradient-to-t from-primary/30 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Footer component ──
function Footer() {
  return (
    <footer className="bg-primary text-white rounded-t-[3rem] md:rounded-t-[4rem] pt-16 pb-10 border-t border-accent/15">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-14 text-left">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                <PawPrint size={16} className="text-primary" />
              </div>
              <span className="font-sans font-bold text-accent tracking-widest uppercase text-base">Petlores</span>
            </div>
            <p className="text-white/50 text-xs md:text-sm leading-relaxed max-w-xs font-sans">
              Hotel e hospedagem familiar de pets no bairro Ouro Preto, Belo Horizonte. 
              Cuidado com amor, paciência e responsabilidade extrema.
            </p>
            <div className="flex items-center gap-2 mt-6">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-dot" />
              <span className="font-mono-custom text-white/40 text-[9px] tracking-wider uppercase font-semibold">Sistema Online</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-sans font-bold text-accent text-xs tracking-widest uppercase mb-4">Navegação</p>
            <ul className="flex flex-col gap-2.5">
              {[
                { name: 'Diferenciais', href: '#cuidados' },
                { name: 'Nosso Método', href: '#metodo' },
                { name: 'Avaliações', href: '#depoimentos' },
                { name: 'Hospedagem', href: '#estadias' }
              ].map(item => (
                <li key={item.name}>
                  <a 
                    href={item.href}
                    className="link-lift text-white/50 hover:text-white text-xs font-semibold tracking-wide"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Contacts */}
          <div>
            <p className="font-sans font-bold text-accent text-xs tracking-widest uppercase mb-4">Localização</p>
            <ul className="flex flex-col gap-2.5 text-xs text-white/50">
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                  className="link-lift text-accent hover:text-accent-light font-bold">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
                  className="link-lift text-white/80 hover:text-white">
                  Instagram
                </a>
              </li>
              <li className="mt-1 leading-relaxed">
                Rua Antônio Marzinetti, 100<br />
                Ouro Preto — BH/MG<br />
                CEP 31320-370
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono-custom text-white/30 text-[9px] uppercase tracking-wider">
            © 2026 Petlores. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-2">
            <span className="font-mono-custom text-accent/40 text-[9px] uppercase tracking-widest">
              Empresa gerida por empreendedoras ♀️
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ── App Container ──
export default function App() {
  return (
    <div className="min-h-screen bg-background text-primary selection:bg-accent selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Philosophy />
        <Protocol />
        <Reviews />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
