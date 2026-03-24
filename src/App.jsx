import React, { useEffect, useMemo, useState } from 'react'
import emailjs from '@emailjs/browser'

const logoUrl = '/logo-instruman.png'
const WHATSAPP_NUMBER = '56996413287'

// Reemplaza estos valores con tus credenciales reales de EmailJS
const EMAILJS_SERVICE_ID = 'YOUR_EMAILJS_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_EMAILJS_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_EMAILJS_PUBLIC_KEY'

// Reemplaza estos IDs cuando los tengas
const GOOGLE_ANALYTICS_ID = 'G-XXXXXXXXXX'
const META_PIXEL_ID = '123456789012345'

const IconMenu = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
)

const IconX = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

const IconChevronLeft = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="15 18 9 12 15 6" />
  </svg>
)

const IconChevronRight = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="9 18 15 12 9 6" />
  </svg>
)

const IconSun = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
)

const IconBattery = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="7" width="18" height="10" rx="2" ry="2" />
    <line x1="22" y1="11" x2="22" y2="13" />
    <line x1="6" y1="10" x2="10" y2="10" />
    <line x1="8" y1="8" x2="8" y2="14" />
    <line x1="13" y1="12" x2="17" y2="12" />
  </svg>
)

const IconFactory = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 21h18" />
    <path d="M5 21V10l7 3V10l7 3v8" />
    <path d="M8 21v-4" />
  </svg>
)

const IconHouse = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5 9.5V21h14V9.5" />
  </svg>
)

const IconChart = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 3v18h18" />
    <path d="m7 14 4-4 3 3 5-7" />
  </svg>
)

const IconClipboard = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="8" y="2" width="8" height="4" rx="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
  </svg>
)

const IconPhone = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.62a2 2 0 0 1-.45 2.11L8 9.91a16 16 0 0 0 6.09 6.09l1.46-1.24a2 2 0 0 1 2.11-.45c.84.3 1.72.51 2.62.63A2 2 0 0 1 22 16.92z" />
  </svg>
)

const IconMail = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 4h16v16H4z" />
    <path d="m4 7 8 6 8-6" />
  </svg>
)

const IconMapPin = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22s7-4.35 7-11a7 7 0 1 0-14 0c0 6.65 7 11 7 11z" />
    <circle cx="12" cy="11" r="2.5" />
  </svg>
)

const IconMessageCircle = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 11.5A8.5 8.5 0 0 1 8.5 20L3 21l1-5.5A8.5 8.5 0 1 1 21 11.5z" />
  </svg>
)

const IconShieldCheck = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
)

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1400&q=80',
    title: 'Energía solar para hogares y empresas',
    text: 'Diseño, instalación y soporte técnico para proyectos fotovoltaicos con enfoque comercial y alto valor percibido.',
  },
  {
    image: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1400&q=80',
    title: 'Imagen corporativa que transmite confianza',
    text: 'Landing premium pensada para convertir visitas en cotizaciones reales con una estética industrial y tecnológica.',
  },
  {
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1400&q=80',
    title: 'Soluciones renovables con respaldo profesional',
    text: 'Desde instalaciones residenciales hasta soluciones industriales y respaldo con baterías.',
  },
]

const services = [
  {
    icon: IconHouse,
    title: 'Instalaciones residenciales',
    text: 'Soluciones para viviendas, parcelas y condominios, orientadas a reducir cuentas de energía y aumentar la autonomía eléctrica.',
  },
  {
    icon: IconSun,
    title: 'Proyectos comerciales',
    text: 'Sistemas para locales, oficinas, bodegas y pequeños negocios con una propuesta clara de ahorro, continuidad y retorno.',
  },
  {
    icon: IconFactory,
    title: 'Soluciones industriales',
    text: 'Diseño y ejecución para operaciones de mayor demanda, con acompañamiento técnico y enfoque en continuidad operacional.',
  },
  {
    icon: IconBattery,
    title: 'Respaldo con baterías',
    text: 'Integramos almacenamiento energético para mejorar autonomía, respaldo ante cortes y mayor estabilidad del sistema.',
  },
  {
    icon: IconChart,
    title: 'Mantenimiento y monitoreo',
    text: 'Seguimiento preventivo y correctivo para asegurar rendimiento, vida útil y confianza continua en la instalación.',
  },
  {
    icon: IconClipboard,
    title: 'Evaluación y cotización técnica',
    text: 'Levantamiento inicial, propuesta técnica y acompañamiento comercial para cerrar ventas con una oferta sólida y profesional.',
  },
]

const projects = [
  {
    type: 'Residencial',
    title: 'Instalación en vivienda familiar',
    text: 'Proyecto orientado a reducir la cuenta eléctrica mensual y mejorar la autonomía energética del hogar.',
    image: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1000&q=80',
  },
  {
    type: 'Comercial',
    title: 'Sistema solar para local comercial',
    text: 'Diseñado para disminuir costos operativos y reforzar una imagen sustentable frente a clientes.',
    image: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1000&q=80',
  },
  {
    type: 'Industrial',
    title: 'Solución para operación de alta demanda',
    text: 'Implementación técnica con foco en continuidad operacional, rendimiento y escalabilidad.',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1000&q=80',
  },
]

const testimonials = [
  {
    name: 'María P.',
    role: 'Proyecto residencial',
    text: 'La propuesta fue clara, el proceso muy ordenado y el resultado se sintió profesional desde el primer contacto.',
  },
  {
    name: 'Rodrigo A.',
    role: 'Parcela familiar',
    text: 'Buscábamos una empresa seria y técnica. La experiencia fue ágil, bien explicada y con seguimiento constante.',
  },
  {
    name: 'Daniela G.',
    role: 'Cliente comercial',
    text: 'La solución quedó alineada con lo que necesitábamos: ahorro, imagen sustentable y respaldo confiable.',
  },
]

function trackEvent(eventName, params = {}) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function' && GOOGLE_ANALYTICS_ID !== 'G-XXXXXXXXXX') {
    window.gtag('event', eventName, params)
  }
  if (typeof window !== 'undefined' && typeof window.fbq === 'function' && META_PIXEL_ID !== '123456789012345') {
    window.fbq('trackCustom', eventName, params)
  }
}

function buildWhatsAppMessage(form) {
  return [
    'Hola, quiero solicitar una cotización.',
    '',
    `Nombre: ${form.nombre}`,
    `Teléfono: ${form.telefono}`,
    `Correo: ${form.correo}`,
    `Tipo de proyecto: ${form.proyecto}`,
    `Mensaje: ${form.mensaje || 'Sin mensaje adicional'}`,
  ].join('\n')
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSlide, setActiveSlide] = useState(0)
  const [form, setForm] = useState({
    nombre: '',
    telefono: '',
    correo: '',
    proyecto: 'Residencial',
    mensaje: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const currentSlide = useMemo(() => slides[activeSlide], [activeSlide])

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return

    if (GOOGLE_ANALYTICS_ID !== 'G-XXXXXXXXXX' && !window.gtag) {
      const gaScript = document.createElement('script')
      gaScript.async = true
      gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}`
      document.head.appendChild(gaScript)

      window.dataLayer = window.dataLayer || []
      window.gtag = function () {
        window.dataLayer.push(arguments)
      }
      window.gtag('js', new Date())
      window.gtag('config', GOOGLE_ANALYTICS_ID)
    }

    if (META_PIXEL_ID !== '123456789012345' && !window.fbq) {
      ;(function (f, b, e, v, n, t, s) {
        if (f.fbq) return
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments)
        }
        if (!f._fbq) f._fbq = n
        n.push = n
        n.loaded = true
        n.version = '2.0'
        n.queue = []
        t = b.createElement(e)
        t.async = true
        t.src = v
        s = b.getElementsByTagName(e)[0]
        s.parentNode.insertBefore(t, s)
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js')
      window.fbq('init', META_PIXEL_ID)
      window.fbq('track', 'PageView')
    }
  }, [])

  const goPrev = () => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
  const goNext = () => setActiveSlide((prev) => (prev + 1) % slides.length)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const openWhatsApp = () => {
    const text = buildWhatsAppMessage(form)
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setSubmitError('')
    setSubmitted(false)

    try {
      if (
        EMAILJS_SERVICE_ID === 'YOUR_EMAILJS_SERVICE_ID' ||
        EMAILJS_TEMPLATE_ID === 'YOUR_EMAILJS_TEMPLATE_ID' ||
        EMAILJS_PUBLIC_KEY === 'YOUR_EMAILJS_PUBLIC_KEY'
      ) {
        throw new Error('Debes completar las credenciales de EmailJS en src/App.jsx')
      }

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.nombre,
          from_email: form.correo,
          phone: form.telefono,
          project_type: form.proyecto,
          message: form.mensaje || 'Sin mensaje adicional',
          to_email: 'contacto@instruman.cl',
        },
        EMAILJS_PUBLIC_KEY
      )

      trackEvent('generate_lead_form', { project_type: form.proyecto })
      setSubmitted(true)
      setForm({
        nombre: '',
        telefono: '',
        correo: '',
        proyecto: 'Residencial',
        mensaje: '',
      })
    } catch (error) {
      setSubmitError(error.message || 'No fue posible enviar el formulario.')
    } finally {
      setSending(false)
    }
  }

  const navLinks = [
    { href: '#servicios', label: 'Servicios' },
    { href: '#beneficios', label: 'Beneficios' },
    { href: '#proyectos', label: 'Proyectos' },
    { href: '#testimonios', label: 'Testimonios' },
    { href: '#cotizar', label: 'Cotizar' },
  ]

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <div className="bg-slate-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2 text-sm md:flex-row md:items-center md:justify-between">
          <p>Soluciones solares para hogares, comercios e industria</p>
          <div className="flex flex-wrap gap-4 text-white/80">
            <span className="inline-flex items-center gap-2"><IconMail className="h-4 w-4" /> contacto@instruman.cl</span>
            <span className="inline-flex items-center gap-2"><IconPhone className="h-4 w-4" /> +56 9 6413 287</span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <a href="#inicio" className="flex items-center gap-3">
            <img src={logoUrl} alt="Instruman Energías Renovables" className="h-12 w-12 rounded-2xl object-contain shadow-lg shadow-slate-200/50" />
            <div>
              <div className="text-lg font-black tracking-wide text-slate-900">INSTRUMAN</div>
              <div className="-mt-0.5 text-[11px] font-bold uppercase tracking-[0.28em] text-green-600">
                Energías Renovables
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-semibold text-slate-600 transition hover:text-slate-950">
                {link.label}
              </a>
            ))}
            <a
              href="#cotizar"
              className="rounded-full bg-gradient-to-r from-green-500 to-emerald-400 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-green-500/20 transition hover:-translate-y-0.5"
            >
              Solicitar cotización
            </a>
          </nav>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white lg:hidden"
            aria-label="Abrir menú"
          >
            {mobileOpen ? <IconX className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 font-semibold text-slate-700 hover:bg-slate-100"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <section id="inicio" className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,197,94,0.18),transparent_28%),linear-gradient(120deg,#0f172a_0%,#0b2f57_45%,#020617_100%)]" />
        <div className="absolute inset-0 grid-overlay opacity-10" />

        <div className="relative mx-auto grid min-h-[88vh] max-w-7xl items-center gap-10 px-4 py-14 lg:grid-cols-[1.02fr_.98fr] lg:py-20">
          <div>
            <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur">
              Energía limpia, ahorro real y diseño premium
            </span>
            <h1 className="mt-6 max-w-3xl text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              Soluciones energéticas renovables para <span className="bg-gradient-to-r from-green-300 to-emerald-500 bg-clip-text text-transparent">vender más</span> y proyectar confianza.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/78">
              Sitio desarrollado en React + Tailwind con carrusel profesional, menú móvil real, WhatsApp automático y estructura compatible con Vercel.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#cotizar"
                onClick={() => trackEvent('cta_click_hero', { location: 'hero' })}
                className="rounded-full bg-gradient-to-r from-green-500 to-emerald-400 px-7 py-4 font-bold text-white shadow-lg shadow-green-500/25 transition hover:-translate-y-0.5"
              >
                Quiero una propuesta
              </a>
              <a href="#proyectos" className="rounded-full border border-white/20 bg-white/10 px-7 py-4 font-bold text-white backdrop-blur transition hover:bg-white/15">
                Ver proyectos
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                ['70%', 'Ahorro potencial según consumo y diseño del sistema.'],
                ['360°', 'Evaluación, instalación, monitoreo y postventa.'],
                ['Vercel', 'Listo para desplegar con una estructura moderna.'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-white/10 p-5 text-white backdrop-blur-xl">
                  <p className="text-3xl font-black">{title}</p>
                  <p className="mt-1 text-sm text-white/75">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[30px] border border-white/10 bg-white/5 shadow-2xl shadow-slate-950/40 backdrop-blur">
              <div className="relative h-[540px] overflow-hidden">
                {slides.map((slide, i) => (
                  <div
                    key={slide.title}
                    className={`absolute inset-0 transition-opacity duration-700 ${i === activeSlide ? 'opacity-100' : 'opacity-0'}`}
                  >
                    <img src={slide.image} alt={slide.title} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/25 to-slate-950/20" />
                  </div>
                ))}

                <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                  <div className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
                    Carrusel fotovoltaico
                  </div>
                  <div className="flex gap-2">
                    <button onClick={goPrev} className="rounded-full border border-white/15 bg-white/10 p-3 text-white backdrop-blur transition hover:bg-white/20" aria-label="Anterior">
                      <IconChevronLeft className="h-5 w-5" />
                    </button>
                    <button onClick={goNext} className="rounded-full border border-white/15 bg-white/10 p-3 text-white backdrop-blur transition hover:bg-white/20" aria-label="Siguiente">
                      <IconChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="rounded-[26px] border border-white/10 bg-white/10 p-6 text-white backdrop-blur-xl">
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-green-300">Diseño industrial + tecnológico</p>
                    <h2 className="mt-2 text-2xl font-black">{currentSlide.title}</h2>
                    <p className="mt-2 max-w-xl text-white/80">{currentSlide.text}</p>
                    <div className="mt-5 flex gap-2">
                      {slides.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setActiveSlide(i)}
                          className={`h-2.5 rounded-full transition-all ${i === activeSlide ? 'w-10 bg-green-400' : 'w-2.5 bg-white/50'}`}
                          aria-label={`Ir a slide ${i + 1}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="servicios" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.24em] text-green-600">Oferta comercial</p>
            <h2 className="mt-3 text-4xl font-black text-slate-900">Servicios diseñados para vender, instalar y fidelizar clientes</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Una oferta comercial lista para captar leads residenciales y empresariales, con foco en soluciones fotovoltaicas reales y alto valor percibido.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <div key={service.title} className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/55 transition hover:-translate-y-1 hover:border-green-200">
                  <div className="mb-5 inline-flex rounded-2xl bg-green-50 p-4 text-green-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900">{service.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{service.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="beneficios" className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-green-600">Valor percibido</p>
            <h2 className="mt-3 text-4xl font-black text-slate-900">Una web más sólida transmite una empresa más confiable</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Mejoramos la presencia visual para que el sitio se sienta más premium, técnico y comercial, sin perder claridad en el mensaje.
            </p>

            <div className="mt-8 space-y-4">
              {[
                ['Imagen corporativa fuerte', 'Paleta industrial, tipografía robusta, superficies limpias y jerarquía visual clara.'],
                ['Mejor conversión', 'Botones destacados, formulario visible y una narrativa enfocada en cotización.'],
                ['Escalable a campañas', 'Ideal para anuncios, remarketing, WhatsApp Business y futuras integraciones.'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <h3 className="font-black text-slate-900">{title}</h3>
                  <p className="mt-1 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] bg-gradient-to-br from-slate-900 via-[#0b2f57] to-slate-950 p-8 text-white shadow-2xl shadow-slate-300/30">
            <p className="text-sm font-black uppercase tracking-[0.24em] text-green-300">Proceso sugerido</p>
            <h3 className="mt-3 text-3xl font-black">Embudo comercial simple y efectivo</h3>
            <div className="mt-8 space-y-5">
              {[
                ['1', 'Captación del lead', 'El cliente llega por campaña, referencia o búsqueda.'],
                ['2', 'Evaluación inicial', 'Se levantan consumo, ubicación y necesidad energética.'],
                ['3', 'Propuesta técnica', 'Se presenta una cotización clara, sólida y profesional.'],
                ['4', 'Cierre e instalación', 'Se ejecuta el proyecto y se abre la puerta a postventa.'],
              ].map(([n, title, text]) => (
                <div key={n} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 font-black text-green-300">{n}</div>
                  <div>
                    <p className="font-bold">{title}</p>
                    <p className="text-white/75">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="proyectos" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.24em] text-green-600">Proyectos destacados</p>
            <h2 className="mt-3 text-4xl font-black text-slate-900">Espacios listos para mostrar instalaciones reales</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">Puedes reemplazar estas tarjetas por fotos propias y resultados reales de cada proyecto.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <article key={project.title} className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-xl shadow-slate-200/55">
                <img src={project.image} alt={project.title} className="h-64 w-full object-cover" />
                <div className="p-7">
                  <p className="text-sm font-black uppercase tracking-[0.18em] text-green-600">{project.type}</p>
                  <h3 className="mt-2 text-2xl font-black text-slate-900">{project.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{project.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonios" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.24em] text-green-600">Prueba social</p>
            <h2 className="mt-3 text-4xl font-black text-slate-900">Testimonios listos para reforzar confianza</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">Ideal para instalaciones en casa, parcelas o clientes comerciales.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className="rounded-3xl border border-slate-200 bg-slate-50 p-7 shadow-lg shadow-slate-200/55">
                <p className="text-lg italic leading-8 text-slate-600">“{item.text}”</p>
                <p className="mt-6 font-black text-slate-900">{item.name} · {item.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-slate-900 via-[#0b2f57] to-slate-950 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-2">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-green-300">Cobertura nacional</p>
            <h2 className="mt-3 text-4xl font-black">Presencia visual para crecer en todo Chile</h2>
            <p className="mt-4 text-lg leading-8 text-white/75">
              Esta sección sirve para comunicar alcance territorial, atención por regiones y visión de crecimiento.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ['Zona Norte', 'Faenas, alta radiación solar y proyectos especiales.'],
                ['Zona Centro', 'Viviendas, pymes, condominios y comercios.'],
                ['Zona Sur', 'Respaldo, continuidad y eficiencia energética.'],
                ['Proyectos especiales', 'Evaluación técnica según ubicación y demanda.'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="font-bold">{title}</p>
                  <p className="text-white/70">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="cotizar" className="rounded-[30px] bg-white p-8 text-slate-800 shadow-2xl shadow-slate-950/25">
            <p className="text-sm font-black uppercase tracking-[0.24em] text-green-600">Solicita una cotización</p>
            <h3 className="mt-3 text-3xl font-black text-slate-900">Convierte visitas en oportunidades reales</h3>
            <p className="mt-3 leading-7 text-slate-600">El formulario quedó preparado para EmailJS y el botón de WhatsApp envía los datos precargados.</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <input name="nombre" value={form.nombre} onChange={handleChange} className="rounded-2xl border border-slate-300 px-5 py-4 outline-none transition focus:border-green-400" type="text" placeholder="Nombre" required />
                <input name="telefono" value={form.telefono} onChange={handleChange} className="rounded-2xl border border-slate-300 px-5 py-4 outline-none transition focus:border-green-400" type="tel" placeholder="Teléfono" required />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <input name="correo" value={form.correo} onChange={handleChange} className="rounded-2xl border border-slate-300 px-5 py-4 outline-none transition focus:border-green-400" type="email" placeholder="Correo" required />
                <select name="proyecto" value={form.proyecto} onChange={handleChange} className="rounded-2xl border border-slate-300 px-5 py-4 outline-none transition focus:border-green-400">
                  <option>Residencial</option>
                  <option>Comercial</option>
                  <option>Industrial</option>
                  <option>Respaldo con baterías</option>
                </select>
              </div>
              <textarea name="mensaje" value={form.mensaje} onChange={handleChange} className="min-h-[130px] w-full rounded-2xl border border-slate-300 px-5 py-4 outline-none transition focus:border-green-400" placeholder="Cuéntanos qué necesitas" />
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full rounded-full bg-gradient-to-r from-green-500 to-emerald-400 px-6 py-4 text-base font-black text-white shadow-lg shadow-green-500/20 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {sending ? 'Enviando...' : 'Enviar por EmailJS'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('whatsapp_lead_click', { project_type: form.proyecto })
                    openWhatsApp()
                  }}
                  className="w-full rounded-full border border-green-200 bg-green-50 px-6 py-4 text-base font-black text-green-700 transition hover:bg-green-100"
                >
                  Enviar por WhatsApp
                </button>
              </div>
            </form>

            {submitted && (
              <div className="mt-4 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                Formulario enviado correctamente por EmailJS.
              </div>
            )}

            {submitError && (
              <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                {submitError}
              </div>
            )}

            <div className="mt-6 grid gap-3 text-sm text-slate-500 sm:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-4">contacto@instruman.cl</div>
              <div className="rounded-2xl bg-slate-50 p-4">+56 9 6413 287</div>
              <div className="rounded-2xl bg-slate-50 p-4">WhatsApp directo</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-emerald-700 text-white">
              <IconShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="font-black">Instruman Energías Renovables</p>
              <p className="text-sm text-white/60">Soluciones solares para hogares, comercios e industria</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-white/60">
            <span className="inline-flex items-center gap-2"><IconMapPin className="h-4 w-4" /> Chile</span>
            <span className="inline-flex items-center gap-2"><IconMail className="h-4 w-4" /> contacto@instruman.cl</span>
          </div>
        </div>
      </footer>

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        onClick={() => trackEvent('whatsapp_floating_click', { location: 'floating_button' })}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-4 font-black text-white shadow-2xl transition hover:scale-105"
      >
        <IconMessageCircle className="h-5 w-5" /> WhatsApp
      </a>
    </div>
  )
}
