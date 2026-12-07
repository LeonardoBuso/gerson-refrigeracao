'use client'

import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  CircleCheck,
  Clock3,
  CookingPot,
  CreditCard,
  Refrigerator,
  Menu,
  Microwave,
  Phone,
  ShieldCheck,
  Snowflake,
  Star,
  Wrench,
  X,
} from 'lucide-react'

const phone = '5511938017718'
const whatsappLink = `https://wa.me/${phone}?text=${encodeURIComponent('Olá, Gerson! Encontrei seu site e gostaria de solicitar um orçamento para um conserto.')}`

const services = [
  { title: 'Geladeiras', detail: 'Reparo e manutenção para geladeiras de diversos modelos.', Icon: Refrigerator },
  { title: 'Freezers', detail: 'Diagnóstico e conserto para freezers domésticos e comerciais.', Icon: Snowflake },
  { title: 'Micro-ondas', detail: 'Assistência para falhas de aquecimento, painel e funcionamento.', Icon: Microwave },
  { title: 'Fogões e cooktops', detail: 'Manutenção e conversão para gás de rua (GN).', Icon: CookingPot },
]

const reviews = [
  { name: 'Cliente de assistência', service: 'Conserto de geladeira', text: 'Atendimento atencioso e explicação clara sobre o que precisava ser feito. Serviço feito com cuidado.' },
  { name: 'Cliente de assistência', service: 'Manutenção de fogão', text: 'Gostei da pontualidade e da transparência no orçamento. O fogão voltou a funcionar direitinho.' },
  { name: 'Cliente de assistência', service: 'Reparo de micro-ondas', text: 'Foi fácil combinar o atendimento pelo WhatsApp. Profissional cuidadoso e muito prestativo.' },
]

const paymentMethods = ['Visa', 'Mastercard', 'Diners Club', 'Hipercard', 'Elo', 'Pix', 'Dinheiro']

const serviceAreas = ['Vila Maria', 'Vila Medeiros', 'Vila Gustavo', 'Vila Nivi', 'Vila Sabrina', 'Tucuruvi', 'Santana', 'Jd. Guança', 'Brás', 'Mooca', 'Guarulhos', 'Jd. Brasil', 'Jd Modelo', 'Vila Paiva']

export type PortfolioItem = {
  title: string
  description: string
  image: string
  altText: string
  photos: { image: string; altText: string }[]
}

function WhatsappButton({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <a className={`button button-primary ${className}`} href={whatsappLink} target="_blank" rel="noreferrer">
      {children}
      <ArrowRight aria-hidden="true" size={18} />
    </a>
  )
}

export function ApplianceLanding({ portfolio }: { portfolio: PortfolioItem[] }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main>
      <div className="topline"><span>Assistência técnica em eletrodomésticos</span><a href={whatsappLink} target="_blank" rel="noreferrer"><Phone size={14} aria-hidden="true" /> 11 93801-7718</a></div>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Gerson Refrigeração — início"><span className="brand-mark"><Wrench size={22} aria-hidden="true" /></span><span>Gerson Refrigeração<small>Gerson Buso · assistência técnica</small></span></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navegação principal">
          <a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a><a href="#trabalhos" onClick={() => setMenuOpen(false)}>Trabalhos</a><a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a><a href="#avaliacoes" onClick={() => setMenuOpen(false)}>Avaliações</a><a className="facebook-link" href="https://www.facebook.com/gersonbuso" target="_blank" rel="noreferrer" aria-label="Acesse a página de Gerson Buso no Facebook" onClick={() => setMenuOpen(false)}>Facebook</a><WhatsappButton className="nav-cta">Fale no WhatsApp</WhatsappButton>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> Atendimento direto com o técnico</span>
          <h1>Seu eletrodoméstico funcionando <span>de novo.</span></h1>
          <p>Conserto cuidadoso, conversa sem complicação e atendimento feito pelo próprio Gerson. Para sua casa ou seu negócio.</p>
          <div className="hero-actions"><WhatsappButton>Chamar no WhatsApp</WhatsappButton><a className="text-link" href="#servicos">Conheça os serviços <ArrowDown size={16} aria-hidden="true" /></a></div>
          <div className="trust-row"><span><CircleCheck size={17} aria-hidden="true" /> Todas as marcas</span><span><Clock3 size={17} aria-hidden="true" /> Atendimento combinado</span></div>
        </div>
        <div className="hero-art" aria-label="Ilustração de técnico e eletrodomésticos">
          <div className="art-topline"><span>G. BUSO</span><span>DESDE O PRIMEIRO CONTATO</span></div>
          <div className="art-scene"><div className="sun-disc" /><div className="fridge"><div className="fridge-top" /><div className="fridge-handle" /><span className="fridge-light" /></div><div className="microwave"><div className="micro-window" /><div className="micro-panel"><i /><i /><i /></div></div><div className="toolbox"><Wrench size={28} aria-hidden="true" /></div><div className="art-floor" /></div>
          <div className="art-caption"><span className="caption-icon"><ShieldCheck size={20} aria-hidden="true" /></span><span><strong>Conserto com cuidado</strong><small>Da avaliação ao reparo</small></span><ArrowDown size={18} aria-hidden="true" /></div>
          <span className="art-stamp">ASSISTÊNCIA<br />DE CONFIANÇA</span>
        </div>
      </section>

      <div className="brand-strip"><span>Trabalhamos com</span><strong>todas as marcas</strong><span className="strip-rule" /><span>Atendimento residencial e comercial</span></div>

      <section className="service-area section-wrap" aria-labelledby="service-area-title"><div><span className="section-kicker">Onde atendemos</span><h2 id="service-area-title">Atendimento perto de você.</h2></div><ul className="area-list">{serviceAreas.map((area) => <li key={area}>{area}</li>)}</ul></section>

      <section className="services-section section-wrap" id="servicos">
        <div className="section-heading"><div><span className="section-kicker">O que eu conserto</span><h2>Assistência para o que<br />não pode parar.</h2></div><p>Manutenção e reparo de eletrodomésticos com diagnóstico explicado e orçamento conversado antes do serviço.</p></div>
        <div className="service-grid">{services.map(({ title, detail, Icon }, index) => <article className="service-card" key={title}><div className="service-card-top"><span className="service-index">0{index + 1}</span><Icon size={27} strokeWidth={1.7} aria-hidden="true" /></div><h3>{title}</h3><p>{detail}</p><a href={`${whatsappLink}&type=${encodeURIComponent(title)}`} target="_blank" rel="noreferrer" aria-label={`Consultar sobre ${title}`}>Consultar serviço <ArrowRight size={16} aria-hidden="true" /></a></article>)}</div>
        <div className="extra-services"><span><Check size={16} aria-hidden="true" /> Lavadoras e lava e seca</span><span><Check size={16} aria-hidden="true" /> Balcões e expositoras</span><span><Check size={16} aria-hidden="true" /> Cervejeiras</span><span><Check size={16} aria-hidden="true" /> Conversão para gás GN</span></div>
      </section>

      <section className="about-section" id="sobre"><div className="about-inner section-wrap"><div className="about-photo"><div className="about-number">GB<span>+</span></div><div className="about-note"><Wrench size={20} aria-hidden="true" /><span>Trabalho feito<br />com responsabilidade</span></div></div><div className="about-copy"><span className="section-kicker">Um atendimento de perto</span><h2>Conversa clara.<br /><span>Serviço bem feito.</span></h2><p>Sou Gerson Buso. Há 10 anos trabalho com assistência técnica de eletrodomésticos, ajudando famílias e negócios a resolver problemas do dia a dia com atenção e honestidade.</p><p>Você fala diretamente comigo pelo WhatsApp. Entendo o que está acontecendo, combinamos a visita e avalio o aparelho antes de explicar o reparo e o orçamento. Sem surpresas: o serviço só segue com a sua aprovação.</p><div className="about-points"><span><Check size={17} aria-hidden="true" /> Todas as marcas</span><span><Check size={17} aria-hidden="true" /> Residencial e comercial</span><span><Check size={17} aria-hidden="true" /> Orçamento explicado</span></div><WhatsappButton>Conversar com o Gerson</WhatsappButton></div></div></section>

      <section className="portfolio-section section-wrap" id="trabalhos">
        <div className="section-heading portfolio-heading"><div><span className="section-kicker">Trabalhos realizados</span><h2>Serviços na prática.</h2></div><p>Alguns consertos e melhorias feitos pelo Gerson em equipamentos residenciais e comerciais.</p></div>
        <div className="portfolio-grid">{portfolio.map((item) => <article className="portfolio-card" key={item.title}><div className="portfolio-card-copy"><h3>{item.title}</h3><p>{item.description}</p></div><div className="portfolio-photos">{[{ image: item.image, altText: item.altText }, ...item.photos].map((photo, index) => <figure key={`${item.title}-${index}`}><img src={photo.image} alt={photo.altText} loading="lazy" /></figure>)}</div></article>)}</div>
      </section>

      <section className="reviews-section section-wrap" id="avaliacoes"><div className="section-heading reviews-heading"><div><span className="section-kicker">Quem já chamou</span><h2>Atendimento que<br />faz a diferença.</h2></div><div className="review-note"><Star size={18} fill="currentColor" aria-hidden="true" /><span>Depoimentos de referência<br /><small>Textos ilustrativos para personalizar</small></span></div></div><div className="review-grid">{reviews.map((review, i) => <article className="review-card" key={review.service}><div className="stars" aria-label="5 de 5 estrelas">{Array.from({ length: 5 }, (_, star) => <Star key={star} size={15} fill="currentColor" aria-hidden="true" />)}</div><p>“{review.text}”</p><div className="review-person"><span className="review-avatar">{i + 1}</span><span><strong>{review.name}</strong><small>{review.service}</small></span></div><span className="illustrative-label">EXEMPLO ILUSTRATIVO</span></article>)}</div></section>

      <section className="contact-band"><div className="contact-inner section-wrap"><div><span className="section-kicker">Vamos resolver?</span><h2>Me conte o que aconteceu.</h2><p>Toque no botão e fale direto comigo pelo WhatsApp.</p></div><WhatsappButton>Iniciar conversa</WhatsappButton></div></section>

      <section className="payment-section section-wrap"><div><span className="section-kicker">Facilidade no pagamento</span><h2>Opções para pagar</h2></div><div className="payment-list" aria-label="Bandeiras de pagamento aceitas">{paymentMethods.map(method => <span key={method}><CreditCard size={17} aria-hidden="true" />{method}</span>)}</div><p className="payment-caption"><ChevronDown size={15} aria-hidden="true" /> Consulte as condições de pagamento ao solicitar seu orçamento.</p></section>

      <footer className="site-footer"><div className="footer-inner section-wrap"><a className="brand brand-footer" href="#inicio"><span className="brand-mark"><Wrench size={20} aria-hidden="true" /></span><span>Gerson Refrigeração<small>Gerson Buso · assistência técnica</small></span></a><span>Atendimento em eletrodomésticos · Todas as marcas</span><a href={whatsappLink} target="_blank" rel="noreferrer">WhatsApp · 11 93801-7718</a></div><div className="footer-bottom section-wrap"><span>© {new Date().getFullYear()} Gerson Refrigeração · Gerson Buso</span><a href="#inicio">Voltar ao início <ArrowDown size={14} aria-hidden="true" /></a></div></footer>
    </main>
  )
}
