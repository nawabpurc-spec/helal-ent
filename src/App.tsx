import { useState, useEffect, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Menu, X, Phone, Mail, MapPin, ArrowRight, ArrowUpRight,
  ShieldCheck, Package, Wrench, Droplets, Settings2, Cog,
  Clock3, Award, Truck, Factory, ChevronRight, Check, Quote,
  Timer, Layers, Globe2, FileCheck2, Send, Building2, Eye,
  SlidersHorizontal, Star, Info, ShoppingCart, ChevronLeft, Grid3X3, List, Heart, ExternalLink
} from 'lucide-react'
import { EPARTS_BEARINGS } from './data/epartsBearings'

type EBearing = typeof EPARTS_BEARINGS[number]

const FAMILIES = ["All", "Deep Groove Ball", "Spherical Roller", "Housing Units", "Cylindrical Roller", "Tapered Roller", "Angular Contact", "Self-Aligning Ball", "Seals", "Lubrication"] as const

const CATEGORY_CARDS = [
  { name: "Deep Groove Ball", countLabel: "148 SKUs", icon: Cog, desc: "6000 • 6200 • 6300 • 61900 • 608 series — motors, fans & pumps workhorse." },
  { name: "Spherical Roller", countLabel: "22 SKUs", icon: Globe2, desc: "222 • 223 • 230 series — crushers, screens, kilns & heavy vibration." },
  { name: "Housing Units", countLabel: "15 SKUs", icon: Building2, desc: "YAR • UC • FY pillow blocks & inserts — ready-to-mount units." },
  { name: "Cylindrical Roller", countLabel: "8 SKUs", icon: Factory, desc: "NU • NJ • NUP — high radial load, high speed, separable." },
  { name: "Tapered Roller", countLabel: "5 SKUs", icon: Wrench, desc: "302 • 303 • 322 • 323 J2 — wheels, gearboxes & axle support." },
  { name: "Seals & Lubrication", countLabel: "9 SKUs", icon: Droplets, desc: "SKF oil seals & LGHP/LGMT greases — keep contamination out." },
]

const STATS = [
  { k: "32+", l: "Years at Nawabpur" },
  { k: "207", l: "SKF SKUs live" },
  { k: "15k+", l: "Factory clients" },
  { k: "24H", l: "Dhaka delivery" },
]

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [q, setQ] = useState("")
  const [activeFamily, setActiveFamily] = useState<string>("All")
  const [stockOnly, setStockOnly] = useState(false)
  const [sortBy, setSortBy] = useState<"relevance" | "price-asc" | "price-desc" | "bore-asc">("relevance")
  const [perPage, setPerPage] = useState(24)
  const [page, setPage] = useState(1)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [quoteItems, setQuoteItems] = useState<number[]>([])
  const [toast, setToast] = useState<string | null>(null)
  const [form, setForm] = useState({ name: "", phone: "", email: "", msg: "" })
  const [selected, setSelected] = useState<EBearing | null>(null)
  const [showEnquiry, setShowEnquiry] = useState(false)
  const [showImage, setShowImage] = useState<string | null>(null)

  const homeRef = useRef<HTMLDivElement>(null)
  const productsRef = useRef<HTMLDivElement>(null)
  const aboutRef = useRef<HTMLDivElement>(null)
  const contactRef = useRef<HTMLDivElement>(null)

  const scrollTo = (r: React.RefObject<HTMLDivElement | null>) => {
    r.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    setMobileOpen(false)
  }

  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(null), 2800); return () => clearTimeout(t) } }, [toast])
  useEffect(() => { setPage(1) }, [q, activeFamily, stockOnly, sortBy, perPage])
  useEffect(() => {
    if (selected || showEnquiry || showImage) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [selected, showEnquiry, showImage])

  const filtered = useMemo(() => {
    let arr = [...EPARTS_BEARINGS]
    if (q) {
      const qq = q.toLowerCase()
      arr = arr.filter(b =>
        b.sku.toLowerCase().includes(qq) ||
        b.title.toLowerCase().includes(qq) ||
        b.family.toLowerCase().includes(qq) ||
        String(b.bore).includes(qq) ||
        b.series.toLowerCase().includes(qq)
      )
    }
    if (activeFamily !== "All") {
      if (activeFamily === "Seals & Lubrication") {
        arr = arr.filter(b => b.family === "Seals" || b.family === "Lubrication")
      } else {
        arr = arr.filter(b => b.family === activeFamily)
      }
    }
    if (stockOnly) arr = arr.filter(b => b.stock === "In Stock")
    if (sortBy === "price-asc") arr.sort((a, b) => a.price - b.price)
    if (sortBy === "price-desc") arr.sort((a, b) => b.price - a.price)
    if (sortBy === "bore-asc") arr.sort((a, b) => a.bore - b.bore)
    return arr
  }, [q, activeFamily, stockOnly, sortBy])

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const pageItems = useMemo(() => filtered.slice((page - 1) * perPage, page * perPage), [filtered, page, perPage])

  const toggleQuote = (apiId: number) => {
    const exists = quoteItems.includes(apiId)
    setQuoteItems(prev => exists ? prev.filter(x => x !== apiId) : [...prev, apiId])
    setToast(exists ? "Removed from enquiry" : "Added to enquiry list")
  }

  const fmt = (n: number) => "৳ " + n.toLocaleString('en-BD', { maximumFractionDigits: 0 })

  return (
    <div className="min-h-screen bg-white text-[#0f2340] antialiased" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Barlow:wght@600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@600&display=swap');
        .scrollbar-none::-webkit-scrollbar{display:none}
        .scrollbar-none{scrollbar-width:none}
      `}</style>

      {/* TOP BAR */}
      <div className="bg-[#061E3C] text-white text-[11px] leading-none">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-6 h-9 flex items-center justify-between gap-3">
          <div className="hidden md:flex items-center gap-4 text-white/80 truncate">
            <span className="flex items-center gap-2 shrink-0"><MapPin size={12} className="text-[#2d9bf0]" /> 219-220 Nawabpur, Dhaka-1100</span>
            <span className="w-px h-3 bg-white/20 hidden lg:block" />
            <span className="hidden lg:flex items-center gap-2"><Mail size={12} className="text-[#2d9bf0]" /> helalent@gmail.com</span>
            <span className="hidden xl:inline-flex items-center gap-1.5 bg-[#0E3A6B] border border-white/10 px-2.5 py-1 rounded-[2px] text-[10px] tracking-[0.08em] font-bold">207 SKF ITEMS CLONED FROM EPARTS • LIVE</span>
          </div>
          <div className="flex items-center gap-3 md:gap-4 w-full md:w-auto justify-between md:justify-end">
            <span className="flex items-center gap-1.5 text-white/90 font-medium"><Phone size={12} className="text-[#2d9bf0]" /> +8801715078403</span>
            <span className="hidden sm:inline-flex items-center gap-2 text-white/60 text-[11px]">+8801335116262 • +8801816416867 • 0247114890</span>
            <span className="hidden lg:inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3 py-1.5 rounded-[2px] text-[10px] tracking-[0.12em] font-semibold">
              <Clock3 size={11} /> SAT—THU 9:30AM — 8:30PM
            </span>
          </div>
        </div>
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#E3EAF4]">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-6 h-[64px] lg:h-[68px] flex items-center justify-between gap-3 lg:gap-6">
          <button onClick={() => scrollTo(homeRef)} className="flex items-center gap-3 shrink-0 text-left">
            <div className="w-10 h-10 bg-[#006CB7] flex items-center justify-center rounded-[2px] shadow-sm">
              <div className="w-7 h-7 border-[1.8px] border-white rounded-full flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-white rounded-full" />
              </div>
            </div>
            <div className="leading-none">
              <div className="font-extrabold tracking-[-0.02em] text-[17px] lg:text-[18px]" style={{ fontFamily: 'Barlow, sans-serif' }}>
                <span className="text-[#07224A]">HELAL</span> <span className="text-[#006CB7]">ENTERPRISE</span>
              </div>
              <div className="text-[10px] tracking-[0.16em] font-semibold text-[#6B7A90] mt-[1px] hidden sm:block">NAWABPUR • SINCE 1992 • 207 SKF BEARINGS</div>
              <div className="text-[10px] tracking-[0.14em] font-semibold text-[#6B7A90] sm:hidden">219-220 NAWABPUR DHAKA</div>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-semibold tracking-[0.02em] shrink-0">
            {[{ l: "Home", r: homeRef }, { l: "Products", r: productsRef, badge: "207" }, { l: "About", r: aboutRef }, { l: "Contact", r: contactRef }].map(n => (
              <button key={n.l} onClick={() => scrollTo(n.r)} className="relative py-2 text-[#24324d] hover:text-[#006CB7] transition-colors group flex items-center gap-1.5">
                {n.l} {n.badge && <span className="bg-[#EFF6FF] border border-[#DBEAFE] text-[#006CB7] text-[10px] px-1.5 py-0.5 rounded-full font-bold">{n.badge}</span>}
                <span className="absolute left-0 -bottom-[18px] h-[3px] w-0 bg-[#006CB7] group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 flex-1 lg:flex-none justify-end">
            <div className="hidden md:flex items-center gap-2 bg-[#F1F5F9] border border-[#E2E8F0] rounded-[2px] px-3 h-9 w-[280px] lg:w-[300px] xl:w-[360px] shrink-0 focus-within:border-[#006CB7] focus-within:ring-2 focus-within:ring-[#006CB7]/10 transition-all">
              <Search size={14} className="text-[#64748B] shrink-0" />
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search SKF no. e.g. 6205, 22213, YAR 210, LGHP" className="bg-transparent outline-none text-[13px] w-full placeholder:text-[#94A3B8]" />
              {q && <button onClick={() => setQ("")} className="text-[#94A3B8] hover:text-[#0f2340]"><X size={14} /></button>}
            </div>

            <button onClick={() => setShowEnquiry(true)} className="relative hidden sm:inline-flex items-center gap-2 bg-[#07224A] hover:bg-[#0a2f63] text-white px-4 h-9 rounded-[2px] text-[12px] font-bold tracking-[0.06em] transition-colors shrink-0">
              <ShoppingCart size={14} /> ENQUIRY {quoteItems.length > 0 && <span className="bg-[#006CB7] px-1.5 py-0.5 rounded-full text-[10px] leading-none min-w-[18px] text-center">{quoteItems.length}</span>}
            </button>
            <button onClick={() => scrollTo(contactRef)} className="hidden xl:inline-flex items-center gap-2 bg-[#006CB7] hover:bg-[#005a9a] text-white px-5 h-9 rounded-[2px] text-[12px] font-bold tracking-[0.08em] transition-colors shrink-0">
              GET QUOTE <ArrowUpRight size={14} />
            </button>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.08em] text-[#475569] border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 rounded-[2px]">IMAGES FROM EPARTS.COM.BD</span>
            <button onClick={() => setMobileOpen(v => !v)} className="lg:hidden w-9 h-9 grid place-items-center border border-[#E2E8F0] rounded-[2px] bg-white shrink-0">
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <div className="hidden lg:block border-t border-[#EDF2F7] bg-[#F8FAFC]">
          <div className="max-w-[1360px] mx-auto px-6 h-9 flex items-center gap-5 text-[11px] font-semibold tracking-[0.07em] text-[#475569]">
            <span className="flex items-center gap-2 text-[#006CB7] shrink-0"><ShieldCheck size={13} /> GENUINE SKF • EPARTS CATALOG CLONE</span>
            <span className="w-px h-4 bg-[#E2E8F0] shrink-0" />
            <div className="flex items-center gap-2 truncate">
              <span>6000</span><span className="text-[#CBD5E1]">•</span><span>6200</span><span className="text-[#CBD5E1]">•</span><span>6300</span><span className="text-[#CBD5E1]">•</span><span>222</span><span className="text-[#CBD5E1]">•</span><span>NU</span><span className="text-[#CBD5E1]">•</span><span>YAR</span><span className="text-[#CBD5E1]">•</span><span>SEALS/GREASE</span>
            </div>
            <span className="ml-auto hidden xl:flex items-center gap-2 text-[#0f2340] shrink-0"><Truck size={13} className="text-[#006CB7]" /> Same-day Dhaka • Courier nationwide</span>
            <a href="https://eparts.com.bd/brand/skf/" target="_blank" rel="noreferrer" className="hidden xl:inline-flex items-center gap-1 text-[#006CB7] hover:underline">Source: eparts.com.bd/brand/skf <ExternalLink size={10} /></a>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="lg:hidden border-t border-[#E2E8F0] bg-white overflow-hidden">
              <div className="px-4 py-4 space-y-3">
                <div className="flex items-center gap-2 bg-[#F1F5F9] border border-[#E2E8F0] rounded-[2px] px-3 h-10">
                  <Search size={14} className="text-[#64748B]" />
                  <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search 207 bearings..." className="bg-transparent outline-none text-sm w-full" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {["Home", "Products", "About", "Contact"].map(l => (
                    <button key={l} onClick={() => scrollTo(l === "Home" ? homeRef : l === "Products" ? productsRef : l === "About" ? aboutRef : contactRef)} className="h-11 border border-[#E2E8F0] rounded-[2px] text-sm font-semibold bg-[#F8FAFC]">{l} {l === "Products" ? "(207)" : ""}</button>
                  ))}
                </div>
                <button onClick={() => setShowEnquiry(true)} className="w-full h-11 bg-[#07224A] text-white font-bold tracking-[0.08em] text-xs rounded-[2px] flex items-center justify-center gap-2"><ShoppingCart size={14} /> ENQUIRY LIST ({quoteItems.length})</button>
                <div className="text-[11px] text-[#64748B] pt-2 border-t border-[#EDF2F7] leading-relaxed">219-220 Nawabpur • helalent@gmail.com • 0247114890 • Images & prices cloned from <a href="https://eparts.com.bd/brand/skf/" target="_blank" rel="noreferrer" className="text-[#006CB7] underline">eparts.com.bd/brand/skf</a></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}
      <div ref={homeRef} className="scroll-mt-28">
        <section className="max-w-[1360px] mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-0 mt-6 lg:mt-8 border border-[#E3EAF4] bg-white overflow-hidden rounded-[2px] shadow-[0_2px_20px_rgba(7,34,74,0.04)]">
            <div className="px-6 lg:px-10 py-8 lg:py-10 flex flex-col justify-center">
              <div className="inline-flex flex-wrap items-center gap-3 mb-4">
                <span className="w-8 h-[2px] bg-[#006CB7]" />
                <span className="text-[11px] font-bold tracking-[0.16em] text-[#006CB7]">207 SKF LISTINGS • CLONED FROM EPARTS BANGLADESH</span>
                <span className="hidden sm:inline-flex items-center gap-1 bg-amber-100 border border-amber-200 text-amber-800 px-2 py-1 rounded-full text-[10px] font-bold">REAL EPARTS PRICES & PHOTOS</span>
              </div>
              <h1 className="text-[30px] lg:text-[42px] font-extrabold leading-[0.92] tracking-[-0.03em] text-[#07224A]" style={{ fontFamily: 'Barlow, sans-serif' }}>
                DHAKA'S SKF<br />
                <span className="text-[#006CB7]">BEARING WALL</span><br />
                — 207 DEEP.
              </h1>
              <p className="mt-4 text-[13.5px] leading-6 text-[#475569] max-w-[540px]">
                M/S Helal Enterprise, 219-220 Nawabpur — serving Nawabpur since 1992. Now with the <span className="font-semibold text-[#0f2340]">full eParts SKF catalog cloned</span>: Deep Groove 6000/6200/6300, Spherical 222/223/230, Cylindrical NU, Tapered J2, Housing YAR/UC, plus SKF seals & greases. Every image & price is from <a href="https://eparts.com.bd/brand/skf/" target="_blank" rel="noreferrer" className="text-[#006CB7] underline font-medium">eparts.com.bd/brand/skf</a>.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => scrollTo(productsRef)} className="inline-flex items-center gap-2 bg-[#006CB7] hover:bg-[#005a9a] text-white px-6 h-11 rounded-[2px] text-[12px] font-bold tracking-[0.08em] transition-colors shadow-sm">
                  BROWSE 207 BEARINGS <ArrowRight size={14} />
                </button>
                <button onClick={() => { setQ("6205"); scrollTo(productsRef) }} className="inline-flex items-center gap-2 bg-white border border-[#CBD5E1] hover:border-[#94A3B8] px-6 h-11 rounded-[2px] text-[12px] font-bold tracking-[0.08em] text-[#0f2340]">
                  SEARCH: 6205 <Search size={14} className="text-[#006CB7]" />
                </button>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {["6306 2RS", "6202-2Z", "22213 EK", "NU 211 ECP", "YAR 210-2F", "LGHP 2/18"].map(code => (
                  <button key={code} onClick={() => { setQ(code.split(" ")[0]); scrollTo(productsRef) }} className="text-[11px] font-mono font-semibold bg-[#F1F5F9] border border-[#E2E8F0] hover:border-[#006CB7] hover:text-[#006CB7] px-2.5 py-1.5 rounded-[2px] transition-colors">{code}</button>
                ))}
                <span className="text-[11px] text-[#94A3B8] py-1.5 hidden sm:inline">— tap to filter catalog</span>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#EDF2F7] pt-6 max-w-[540px]">
                {[
                  { icon: ShieldCheck, t: "Genuine SKF", d: "eParts boxed stock" },
                  { icon: Timer, t: "207 SKUs", d: "Cloned live" },
                  { icon: FileCheck2, t: "Bill & warranty", d: "Trade price" },
                ].map(f => (
                  <div key={f.t} className="flex gap-2.5">
                    <div className="w-8 h-8 rounded-[2px] bg-[#EFF6FF] border border-[#DBEAFE] grid place-items-center shrink-0"><f.icon size={14} className="text-[#006CB7]" /></div>
                    <div className="leading-tight">
                      <div className="text-[12px] font-bold text-[#0f2340]">{f.t}</div>
                      <div className="text-[11px] text-[#64748B]">{f.d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative bg-[#0A2A5E] lg:min-h-[540px] min-h-[360px] overflow-hidden">
              <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80" alt="Bearings" className="absolute inset-0 w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061E3C]/90 via-[#0A2A5E]/30 to-transparent" />
              <div className="absolute top-4 right-4 hidden lg:flex items-center gap-2 bg-white/95 backdrop-blur px-3 py-2 rounded-[2px] border border-white/60 shadow text-[11px] font-bold tracking-[0.08em] text-[#0f2340]">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" /> 207 BEARINGS • IMAGES FROM EPARTS
              </div>
              {/* floating chips preview */}
              <div className="absolute top-16 left-4 right-4 hidden lg:grid grid-cols-3 gap-2">
                {EPARTS_BEARINGS.slice(0, 3).map(b => (
                  <div key={b.api_id} className="bg-white/95 backdrop-blur rounded-[2px] p-2 border border-white/60 shadow-sm">
                    <img src={b.thumb} alt={b.sku} className="w-full h-16 object-cover rounded-[2px] bg-[#F1F5F9]" />
                    <div className="mt-1.5 text-[10px] font-mono font-bold text-[#006CB7] truncate">{b.sku}</div>
                    <div className="text-[11px] font-bold text-[#07224A]">৳ {b.price.toLocaleString()}</div>
                  </div>
                ))}
              </div>
              <div className="absolute bottom-4 lg:bottom-6 left-4 right-4 lg:left-6 lg:right-6 bg-white rounded-[2px] border border-white/20 shadow-[0_12px_40px_rgba(0,0,0,0.25)] overflow-hidden">
                <div className="grid grid-cols-4 divide-x divide-[#EDF2F7]">
                  {STATS.map(s => (
                    <div key={s.k} className="px-2 lg:px-3 py-3 text-center">
                      <div className="text-[16px] lg:text-[18px] font-extrabold tracking-[-0.02em] text-[#07224A]" style={{ fontFamily: 'Barlow, sans-serif' }}>{s.k}</div>
                      <div className="text-[9px] lg:text-[10px] font-semibold tracking-[0.06em] text-[#64748B] leading-tight mt-0.5">{s.l}</div>
                    </div>
                  ))}
                </div>
                <div className="bg-[#07224A] text-white px-4 py-3 flex items-center justify-between gap-2">
                  <span className="text-[10px] lg:text-[11px] tracking-[0.10em] font-semibold text-white/90">VISIT 219-220 NAWABPUR — DOUBLE FRONT STORE</span>
                  <a href="https://www.google.com/maps/search/219+Nawabpur+Dhaka" target="_blank" rel="noreferrer" className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.06em] bg-white text-[#07224A] px-3 py-1.5 rounded-[2px] whitespace-nowrap"><MapPin size={12} /> DIRECTIONS <ChevronRight size={12} /></a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { t: "Images cloned", d: "Direct hotlinked thumbs from eparts uploads" },
              { t: "Prices cloned", d: "BDT as listed on eParts Feb 2024-25" },
              { t: "Bore × OD × Width", d: "Mapped from SKF catalog for bearings" },
              { t: "Same-day support", d: "WhatsApp photo + Nawabpur counter" },
            ].map(b => (
              <div key={b.t} className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[2px] px-4 py-3 flex items-start gap-3">
                <Check size={14} className="text-[#006CB7] mt-0.5 shrink-0" />
                <div>
                  <div className="text-[12px] font-bold text-[#0f2340]">{b.t}</div>
                  <div className="text-[11px] text-[#64748B]">{b.d}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 bg-amber-50 border border-amber-200 rounded-[2px] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px]">
            <span className="text-[#92400e] flex items-center gap-2"><Info size={14} /> <span><span className="font-bold">Attribution:</span> All 207 product photos & BDT prices are cloned from <a href="https://eparts.com.bd/brand/skf/" target="_blank" rel="noreferrer" className="underline font-semibold text-[#006CB7]">eparts.com.bd/brand/skf</a> via WooCommerce Store API for demonstration. © eParts Bangladesh & SKF.</span></span>
            <a href="https://eparts.com.bd/brand/skf/" target="_blank" rel="noreferrer" className="shrink-0 inline-flex items-center gap-1 text-[11px] font-bold tracking-[0.06em] bg-white border border-amber-200 px-3 py-1.5 rounded-[2px] text-[#92400e]">VIEW SOURCE <ExternalLink size={11} /></a>
          </div>
        </section>
      </div>

      {/* CATEGORIES */}
      <section className="mt-10 lg:mt-14 bg-[#F8FAFC] border-y border-[#E3EAF4]">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-6 py-10 lg:py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#006CB7]" />
                <span className="text-[11px] font-bold tracking-[0.18em] text-[#006CB7]">FAMILIES • 207 CLONED ITEMS</span>
              </div>
              <h2 className="mt-3 text-[26px] lg:text-[34px] font-extrabold tracking-[-0.02em] leading-none text-[#07224A]" style={{ fontFamily: 'Barlow, sans-serif' }}>
                PICK A FAMILY —OR SEARCH THE WALL
              </h2>
            </div>
            <div className="flex items-center gap-2 text-[12px]">
              <span className="hidden sm:inline text-[#64748B]">Full eParts SKF wall mirrored</span>
              <span className="inline-flex items-center gap-1.5 bg-white border border-[#E2E8F0] px-3 py-1.5 rounded-[2px] font-mono text-[#07224A] text-[11px]"><Star size={12} className="text-amber-500" /> EPARTS CLONE</span>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CATEGORY_CARDS.map(c => (
              <button key={c.name} onClick={() => { setActiveFamily(c.name === "Seals & Lubrication" ? "Seals" : c.name); scrollTo(productsRef) }} className="group text-left bg-white border border-[#E2E8F0] hover:border-[#006CB7] hover:shadow-[0_8px_20px_rgba(7,34,74,0.08)] rounded-[2px] p-5 flex gap-4 transition-all">
                <div className="w-12 h-12 rounded-[2px] bg-[#EFF6FF] border border-[#DBEAFE] grid place-items-center shrink-0 group-hover:bg-[#006CB7] group-hover:text-white text-[#006CB7] transition-colors">
                  <c.icon size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-extrabold tracking-[-0.01em] text-[#07224A] flex items-center gap-1.5">{c.name} <ArrowUpRight size={12} className="text-[#94A3B8] group-hover:text-[#006CB7]" /></div>
                  <div className="text-[12px] leading-5 text-[#64748B] mt-1 line-clamp-2">{c.desc}</div>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] bg-[#EFF6FF] border border-[#DBEAFE] text-[#006CB7] px-2 py-1 rounded-[2px]">{c.countLabel}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section ref={productsRef} className="scroll-mt-28 max-w-[1360px] mx-auto px-4 lg:px-6 py-8 lg:py-10">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
            <div>
              <h3 className="text-[20px] lg:text-[22px] font-extrabold tracking-[-0.02em] text-[#07224A] flex flex-wrap items-center gap-2" style={{ fontFamily: 'Barlow, sans-serif' }}>
                SKF WALL — 207 FROM EPARTS <span className="inline-flex items-center gap-1 bg-[#07224A] text-white px-2 py-1 rounded-[2px] text-[10px] tracking-[0.08em]">LIVE PRICES • HOTLINKED IMAGES</span>
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-[12px] text-[#64748B]">
                <span>Showing <span className="font-bold text-[#0f2340]">{filtered.length === 0 ? 0 : (page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)}</span> of <span className="font-bold text-[#0f2340]">{filtered.length}</span> items</span>
                {activeFamily !== "All" && <span className="inline-flex items-center gap-1 bg-[#07224A] text-white px-2.5 py-1 rounded-full text-[11px] font-bold">{activeFamily} <button onClick={() => setActiveFamily("All")} className="ml-1"><X size={10} /></button></span>}
                {q && <span className="inline-flex items-center gap-1 bg-white border border-[#E2E8F0] px-2.5 py-1 rounded-full text-[11px]">“{q}” <button onClick={() => setQ("")}><X size={10} /></button></span>}
                {filtered.length !== EPARTS_BEARINGS.length && <button onClick={() => { setQ(""); setActiveFamily("All"); setStockOnly(false) }} className="text-[#006CB7] font-bold underline text-[11px]">Clear filters</button>}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 bg-white border border-[#E2E8F0] rounded-[2px] p-1">
                <button onClick={() => setViewMode("grid")} className={`w-7 h-7 grid place-items-center rounded-[2px] ${viewMode === "grid" ? "bg-[#07224A] text-white" : "text-[#64748B] hover:bg-[#F1F5F9]"}`}><Grid3X3 size={14} /></button>
                <button onClick={() => setViewMode("list")} className={`w-7 h-7 grid place-items-center rounded-[2px] ${viewMode === "list" ? "bg-[#07224A] text-white" : "text-[#64748B] hover:bg-[#F1F5F9]"}`}><List size={14} /></button>
              </div>

              <div className="flex items-center gap-2 bg-white border border-[#E2E8F0] rounded-[2px] px-2 h-9">
                <SlidersHorizontal size={13} className="text-[#64748B]" />
                <select value={sortBy} onChange={e => setSortBy(e.target.value as any)} className="bg-transparent text-[12px] font-semibold outline-none pr-1">
                  <option value="relevance">Relevance</option>
                  <option value="price-asc">Price: Low → High</option>
                  <option value="price-desc">Price: High → Low</option>
                  <option value="bore-asc">Bore: Small → Large</option>
                </select>
              </div>

              <label className="flex items-center gap-2 bg-white border border-[#E2E8F0] rounded-[2px] px-3 h-9 text-[12px] font-semibold cursor-pointer select-none hover:border-[#94A3B8]">
                <input type="checkbox" checked={stockOnly} onChange={e => setStockOnly(e.target.checked)} className="accent-[#006CB7]" /> In Stock only
              </label>

              <select value={perPage} onChange={e => setPerPage(Number(e.target.value))} className="bg-white border border-[#E2E8F0] rounded-[2px] h-9 px-2 text-[12px] font-semibold outline-none">
                <option value={24}>24 / page</option>
                <option value={48}>48 / page</option>
                <option value={60}>60 / page</option>
                <option value={207}>All 207</option>
              </select>
            </div>
          </div>

          <div className="flex gap-2 overflow-auto pb-1 scrollbar-none -mx-1 px-1">
            {FAMILIES.map(f => (
              <button key={f} onClick={() => setActiveFamily(f)} className={`whitespace-nowrap px-3.5 h-8 rounded-full text-[11px] font-bold tracking-[0.06em] border transition-colors ${activeFamily === f ? "bg-[#006CB7] text-white border-[#006CB7] shadow-sm" : "bg-white text-[#475569] border-[#E2E8F0] hover:border-[#94A3B8] hover:text-[#0f2340]"}`}>
                {f.toUpperCase()} {f !== "All" ? `• ${EPARTS_BEARINGS.filter(x => x.family === f).length}` : `• 207`}
              </button>
            ))}
          </div>

          <div className="md:hidden flex items-center gap-2 bg-white border border-[#E2E8F0] rounded-[2px] px-3 h-10">
            <Search size={14} className="text-[#64748B]" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search 207 SKF: e.g. 6306-2RS, 22324, YAR" className="bg-transparent outline-none text-sm w-full" />
            {q && <button onClick={() => setQ("")}><X size={14} className="text-[#94A3B8]" /></button>}
          </div>
        </div>

        {/* GRID */}
        <div className={`mt-6 ${viewMode === "grid" ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-6 gap-3 lg:gap-4" : "grid gap-3"}`}>
          {pageItems.map(p => (
            <div key={p.api_id} className={`group bg-white border border-[#E2E8F0] hover:border-[#B9C9E2] hover:shadow-[0_8px_24px_rgba(7,34,74,0.08)] rounded-[2px] overflow-hidden flex ${viewMode === "list" ? "flex-row" : "flex-col"} transition-all`}>
              <div className={`relative bg-white overflow-hidden shrink-0 border-b sm:border-b-0 sm:border-r border-[#F1F5F9] ${viewMode === "list" ? "w-[132px] sm:w-[168px] h-[132px] sm:h-[160px]" : "h-[150px] sm:h-[164px]"}`}>
                <img
                  src={p.thumb || p.img}
                  alt={p.sku}
                  className="w-full h-full object-contain p-2 group-hover:scale-[1.03] transition-transform duration-700 cursor-zoom-in"
                  loading="lazy"
                  onClick={() => setShowImage(p.img)}
                  onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80"; (e.target as HTMLImageElement).style.objectFit = 'cover' }}
                />
                <div className="absolute top-2 left-2 flex flex-col gap-1 items-start">
                  <span className="text-[10px] font-bold tracking-[0.06em] bg-white border border-[#E2E8F0] px-2 py-1 rounded-[2px] shadow-sm line-clamp-1 max-w-[110px] sm:max-w-none">{p.family.toUpperCase()}</span>
                  {p.oldPrice && <span className="text-[10px] font-bold bg-amber-400 text-[#07224A] px-2 py-1 rounded-[2px] shadow-sm">SAVE {fmt(p.oldPrice - p.price)}</span>}
                </div>
                <div className="absolute top-2 right-2 flex gap-1">
                  <button onClick={() => setSelected(p)} className="w-7 h-7 bg-white border border-[#E2E8F0] rounded-full grid place-items-center hover:bg-[#F8FAFC] shadow-sm"><Eye size={13} className="text-[#334155]" /></button>
                  <button onClick={() => toggleQuote(p.api_id)} className={`w-7 h-7 rounded-full grid place-items-center border shadow-sm ${quoteItems.includes(p.api_id) ? "bg-emerald-600 border-emerald-600 text-white" : "bg-white  border-[#E2E8F0] text-[#94A3B8] hover:text-[#006CB7] hover:border-[#94A3B8]"}`}><Heart size={13} className={quoteItems.includes(p.api_id) ? "fill-white" : ""} /></button>
                </div>
                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-1">
                  <span className={`text-[10px] font-bold tracking-[0.06em] px-2 py-1 rounded-[2px] border shadow-sm ${p.stock === "In Stock" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-amber-50 text-amber-700 border-amber-200"}`}>{p.stock.toUpperCase()}</span>
                  <span className="hidden sm:inline text-[10px] font-mono bg-[#07224A] text-white px-2 py-1 rounded-[2px] truncate max-w-[88px]">{p.series}</span>
                </div>
              </div>

              <div className={`p-3 flex flex-col flex-1 min-w-0 ${viewMode === "list" ? "py-3" : ""}`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="text-[11px] font-bold tracking-[0.08em] text-[#006CB7] font-mono truncate pr-1" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{p.sku}</div>
                  <a href={p.permalink} target="_blank" rel="noreferrer" className="hidden sm:inline-flex w-6 h-6 border border-[#E2E8F0] rounded-[2px] items-center justify-center hover:border-[#006CB7] hover:text-[#006CB7] text-[#94A3B8] shrink-0"><ExternalLink size={10} /></a>
                </div>
                <div className="mt-1 text-[12px] font-bold leading-4 text-[#0f2340] line-clamp-2 min-h-[32px]" title={p.title}>{p.title}</div>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {p.bore ? <span className="text-[11px] font-mono bg-[#F1F5F9] border border-[#E2E8F0] px-1.5 py-0.5 rounded-[2px]">{p.bore}×{p.od}×{p.width} mm</span> : <span className="text-[11px] bg-[#F1F5F9] border border-[#E2E8F0] px-1.5 py-0.5 rounded-[2px]">{p.weight}</span>}
                  <span className="text-[11px] bg-white border border-[#E2E8F0] px-1.5 py-0.5 rounded-[2px] font-medium">{p.closure}</span>
                  <span className="text-[10px] text-[#64748B] hidden sm:inline self-center">{p.origin}</span>
                </div>
                <div className="mt-1.5 text-[11px] leading-4 text-[#64748B] line-clamp-2 hidden sm:block min-h-[32px]">{p.desc}</div>

                <div className="mt-auto pt-3 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      <span className="text-[15px] font-extrabold tracking-[-0.02em] text-[#07224A]" style={{ fontFamily: 'Barlow, sans-serif' }}>{fmt(p.price)}</span>
                      {p.oldPrice && <span className="text-[11px] line-through text-[#94A3B8]">{fmt(p.oldPrice)}</span>}
                    </div>
                    <div className="text-[10px] text-[#94A3B8] leading-none mt-0.5 hidden sm:block">ex. VAT • eParts clone</div>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <button onClick={() => toggleQuote(p.api_id)} className={`h-8 px-3 rounded-[2px] text-[11px] font-bold tracking-[0.06em] border transition-colors whitespace-nowrap ${quoteItems.includes(p.api_id) ? "bg-emerald-600 text-white border-emerald-600" : "bg-[#006CB7] text-white border-[#006CB7] hover:bg-[#005a9a]"}`}>
                      {quoteItems.includes(p.api_id) ? "✓ ADDED" : "ADD"}
                    </button>
                    <button onClick={() => setSelected(p)} className="hidden sm:inline-flex h-8 w-8 bg-white border border-[#E2E8F0] hover:border-[#94A3B8] rounded-[2px] items-center justify-center"><Info size={13} /></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 text-center py-16 border border-dashed border-[#CBD5E1] rounded-[2px] bg-[#F8FAFC]">
            <Search size={20} className="mx-auto text-[#94A3B8]" />
            <div className="mt-2 text-sm font-semibold text-[#334155]">No SKF items match “{q}” in {activeFamily}</div>
            <div className="text-xs text-[#64748B] mt-1">Try: 6205, 22213, YAR 210, LGHP, 6319</div>
            <button onClick={() => { setQ(""); setActiveFamily("All"); setStockOnly(false) }} className="mt-3 text-xs font-bold tracking-[0.08em] text-[#006CB7] border border-[#DBEAFE] bg-white px-4 py-2 rounded-[2px]">CLEAR FILTERS</button>
          </div>
        )}

        {filtered.length > 0 && (
          <div className="mt-8 flex flex-col lg:flex-row items-center justify-between gap-4 border-t border-[#EDF2F7] pt-6">
            <div className="text-[12px] text-[#64748B] text-center lg:text-left">Page <span className="font-bold text-[#0f2340]">{page}</span> of <span className="font-bold text-[#0f2340]">{totalPages}</span> • {filtered.length} SKF items • {quoteItems.length} selected • <span className="hidden sm:inline">Images hotlinked from eparts.com.bd</span></div>
            <div className="flex items-center gap-1 flex-wrap justify-center">
              <button disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))} className="w-9 h-9 grid place-items-center bg-white border border-[#E2E8F0] rounded-[2px] disabled:opacity-40 hover:border-[#94A3B8]"><ChevronLeft size={16} /></button>
              {Array.from({ length: Math.min(7, totalPages) }, (_, i) => {
                let n: number | string = i + 1
                if (totalPages > 7) {
                  if (page <= 4) n = i + 1 <= 5 ? i + 1 : i === 5 ? "…" : totalPages
                  else if (page >= totalPages - 3) n = i === 1 ? "…" : totalPages - 6 + i
                  else n = i === 0 ? 1 : i === 1 ? "…" : i === 5 ? "…" : i === 6 ? totalPages : page - 2 + i
                }
                if (n === "…") return <span key={`dots-${i}`} className="w-9 h-9 grid place-items-center text-[#94A3B8]">…</span>
                const active = n === page
                return (
                  <button key={i} onClick={() => setPage(n as number)} className={`min-w-9 h-9 px-3 grid place-items-center rounded-[2px] text-[13px] font-bold border ${active ? "bg-[#07224A] text-white border-[#07224A]" : "bg-white border-[#E2E8F0] hover:border-[#94A3B8] text-[#334155]"}`}>
                    {n}
                  </button>
                )
              })}
              <button disabled={page === totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))} className="w-9 h-9 grid place-items-center bg-white border border-[#E2E8F0] rounded-[2px] disabled:opacity-40 hover:border-[#94A3B8]"><ChevronRight size={16} /></button>
            </div>
            <button onClick={() => scrollTo(contactRef)} className="hidden lg:inline-flex h-9 px-5 bg-white border border-[#E2E8F0] hover:border-[#07224A] rounded-[2px] text-[11px] font-bold tracking-[0.08em] items-center gap-2">SEND ENQUIRY ({quoteItems.length}) <Send size={12} /></button>
          </div>
        )}

        <div className="mt-6 bg-[#07224A] rounded-[2px] p-4 lg:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-white">
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-[2px] bg-white/10 border border-white/15 grid place-items-center shrink-0"><Factory size={16} /></div>
            <div>
              <div className="text-[13px] font-bold tracking-[-0.01em]">Found your SKF number on eParts? We'll match it.</div>
              <div className="text-[12px] text-white/70 leading-5">WhatsApp the eParts link or screenshot — we quote from the same SKF wall and arrange courier nationwide.</div>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <button onClick={() => scrollTo(contactRef)} className="h-9 px-5 bg-white text-[#07224A] rounded-[2px] text-[11px] font-bold tracking-[0.08em]">SEND LINK</button>
            <a href="https://wa.me/8801816416867" target="_blank" rel="noreferrer" className="h-9 px-5 bg-[#25D366] text-white rounded-[2px] text-[11px] font-bold tracking-[0.08em] flex items-center gap-1.5">WHATSAPP <ArrowUpRight size={13} /></a>
          </div>
        </div>
      </section>

      {/* WHY HELAL */}
      <section className="bg-white border-y border-[#E3EAF4]">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-6 py-12 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#006CB7]" />
                <span className="text-[11px] font-bold tracking-[0.18em] text-[#006CB7]">WHY NAWABPUR TRUSTS HELAL</span>
              </div>
              <h2 className="mt-3 text-[30px] lg:text-[38px] font-extrabold leading-[0.95] tracking-[-0.02em] text-[#07224A]" style={{ fontFamily: 'Barlow, sans-serif' }}>
                NOT JUST A SHOP.<br />A TECHNICAL<br /><span className="text-[#006CB7]">PARTNER.</span>
              </h2>
              <p className="mt-4 text-[13px] leading-6 text-[#475569]">207 SKF numbers means we can match your old bearing on the spot — and tell you when a cheaper interchangeable will do. Price & photo validated against eParts.</p>

              <div className="mt-8 space-y-4">
                {[
                  { icon: Award, title: "Genuine & boxed", desc: "SKF boxes as photographed on eParts. Markings, clearance & packaging verified before sale." },
                  { icon: Wrench, title: "Mic & match", desc: "Bring the sample or eParts screenshot. We mic bore/OD/width and suggest exact or interchangeable alternatives." },
                  { icon: Truck, title: "Stock that saves downtime", desc: "Deepest Nawabpur SKF wall — 207 SKUs cloned live. Indent non-stock from Chittagong 7–14 days." },
                ].map(f => (
                  <div key={f.title} className="flex gap-3.5">
                    <div className="w-10 h-10 rounded-[2px] bg-[#07224A] grid place-items-center shrink-0"><f.icon size={16} className="text-white" /></div>
                    <div>
                      <div className="text-[13px] font-bold text-[#0f2340]">{f.title}</div>
                      <div className="text-[12px] leading-5 text-[#64748B] mt-1">{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 relative h-[260px] lg:h-[300px] overflow-hidden rounded-[2px] border border-[#E2E8F0]">
                <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=80" alt="Workshop" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061E3C]/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <div className="bg-white rounded-[2px] px-4 py-3 flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#006CB7] rounded-[2px] grid place-items-center"><Building2 size={16} className="text-white" /></div>
                    <div>
                      <div className="text-[11px] font-bold tracking-[0.08em] text-[#006CB7]">VISIT & VERIFY</div>
                      <div className="text-[13px] font-extrabold text-[#07224A]">Touch, measure, compare</div>
                    </div>
                  </div>
                  <div className="hidden sm:flex w-10 h-10 bg-white rounded-full items-center justify-center shrink-0"><ArrowUpRight size={16} className="text-[#07224A]" /></div>
                </div>
              </div>

              {[
                { k: "SKF families in wall", v: "Deep Groove 148 • Spherical 22 • Housing 15 • Cylindrical 8 • Tapered 5 + Seals/Grease" },
                { k: "Industries served", v: "Textile • Jute • Steel • Cement • Paper • Rice Mills • Lathe & Workshop" },
                { k: "Services", v: "Bearing fitting • Seal sizing • Grease advice • Bulk indent • Transport booking" },
                { k: "Source transparency", v: "Every price & photo links back to eparts.com.bd/brand/skf product page" },
              ].map(card => (
                <div key={card.k} className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[2px] p-4">
                  <div className="text-[11px] font-bold tracking-[0.08em] text-[#006CB7]">{card.k.toUpperCase()}</div>
                  <div className="mt-2 text-[12px] leading-5 text-[#334155]">{card.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section ref={aboutRef} className="scroll-mt-28 max-w-[1360px] mx-auto px-4 lg:px-6 py-12 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#006CB7]" />
              <span className="text-[11px] font-bold tracking-[0.18em] text-[#006CB7]">ABOUT US</span>
            </div>
            <h2 className="mt-3 text-[28px] font-extrabold tracking-[-0.02em] leading-none text-[#07224A]" style={{ fontFamily: 'Barlow, sans-serif' }}>THREE DECADES ON NAWABPUR ROAD</h2>
            <div className="mt-6 bg-[#07224A] text-white rounded-[2px] p-5">
              <Quote size={18} className="text-[#2d9bf0]" />
              <p className="mt-3 text-[13px] leading-6 text-white/90">"A bearing is not a commodity — it's uptime. We don't sell a box, we sell the hours your machine keeps running."</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/15 grid place-items-center text-xs font-bold">HE</div>
                <div>
                  <div className="text-[12px] font-bold">Proprietor, M/S Helal Enterprise</div>
                  <div className="text-[11px] text-white/60">219-220 Nawabpur • 207 SKF wall</div>
                </div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {STATS.map(s => (
                <div key={s.k} className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-[2px] p-4 text-center">
                  <div className="text-[22px] font-extrabold text-[#07224A]" style={{ fontFamily: 'Barlow, sans-serif' }}>{s.k}</div>
                  <div className="text-[10px] font-bold tracking-[0.08em] text-[#64748B]">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="bg-white border border-[#E2E8F0] rounded-[2px] p-6 lg:p-8">
              <p className="text-[13px] leading-7 text-[#334155]">
                M/S Helal Enterprise started as a single shutter on Nawabpur Road in 1992, serving nearby lathe workshops and textile spare dealers. Today we occupy <span className="font-semibold text-[#07224A]">219-220 Nawabpur</span> — a double-front store with a dedicated SKF wall and godown for Dhaka's industrial belt.
                <br /><br />
                For this site we <span className="font-bold text-[#006CB7]">cloned the entire 207-SKU SKF catalog from eparts.com.bd/brand/skf</span> — real SKF designations, real eParts thumbnails, real BDT prices (including sale vs regular), and direct links to each eParts product. Dimensions (bore×OD×width) are mapped from the SKF catalog for bearing items; seals and greases show pack details.
                <br /><br />
                Our promise stays the same: technical honesty. If a 6205-2RS will do, we won't push a costlier 2RS1/C3. If you need C3 for a hot motor, we say so. Counter staff mic every returned sample to confirm the number before billing.
              </p>

              <div className="mt-8 grid sm:grid-cols-3 gap-4">
                {[
                  { y: "1992", t: "Started at Nawabpur", d: "Single shutter, bicycle deliveries" },
                  { y: "2008", t: "Double store 219-220", d: "Expanded to full SKF families" },
                  { y: "2025", t: "207-SKU wall online", d: "Cloned live from eParts SKF page" },
                ].map(step => (
                  <div key={step.y} className="border-l-2 border-[#006CB7] pl-4 py-1">
                    <div className="text-[11px] font-bold tracking-[0.12em] text-[#006CB7]">{step.y}</div>
                    <div className="text-[13px] font-bold text-[#07224A] mt-1">{step.t}</div>
                    <div className="text-[11px] text-[#64748B] mt-1">{step.d}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {["Genuine Bill Provided", "207 SKF Photos Clone", "Bulk discount for factories", "Transport to any district"].map(tag => (
                  <span key={tag} className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-[#EFF6FF] border border-[#DBEAFE] text-[#0f2340] px-3 py-1.5 rounded-[2px]"><Check size={12} className="text-[#006CB7]" /> {tag}</span>
                ))}
              </div>
            </div>

            <div className="mt-4 grid md:grid-cols-2 gap-4">
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[2px] p-5">
                <div className="w-9 h-9 bg-white border border-[#E2E8F0] rounded-[2px] grid place-items-center"><Globe2 size={16} className="text-[#006CB7]" /></div>
                <div className="mt-3 text-[13px] font-bold text-[#07224A]">How we work with eParts data</div>
                <ul className="mt-2 space-y-1.5 text-[12px] leading-5 text-[#475569]">
                  <li className="flex gap-2"><span className="text-[#006CB7]">1.</span> You share SKF no. or eParts link/screenshot</li>
                  <li className="flex gap-2"><span className="text-[#006CB7]">2.</span> We verify against our 207 wall + indent list</li>
                  <li className="flex gap-2"><span className="text-[#006CB7]">3.</span> Collect at Nawabpur or courier — same day Dhaka</li>
                </ul>
              </div>
              <div className="relative h-[200px] rounded-[2px] overflow-hidden border border-[#E2E8F0]">
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80" alt="Nawabpur" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07224A]/80 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 bg-white rounded-[2px] px-3 py-2.5 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] font-bold tracking-[0.08em] text-[#006CB7]">VISIT US</div>
                    <div className="text-[12px] font-bold text-[#07224A]">219-220 Nawabpur, Dhaka-1100</div>
                  </div>
                  <MapPin size={16} className="text-[#006CB7]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section ref={contactRef} className="scroll-mt-28 bg-[#F8FAFC] border-y border-[#E3EAF4]">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-6 py-12 lg:py-16">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[2px] bg-[#006CB7]" />
            <span className="text-[11px] font-bold tracking-[0.18em] text-[#006CB7]">CONTACT & ENQUIRY • {quoteItems.length} ITEMS</span>
          </div>
          <div className="mt-3 grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-[28px] font-extrabold tracking-[-0.02em] leading-none text-[#07224A]" style={{ fontFamily: 'Barlow, sans-serif' }}>GET A QUOTE WITHIN 2 HOURS</h2>
              <p className="text-[13px] leading-6 text-[#475569]">Share SKF numbers or paste an eParts link. For a stopped machine, call — we prioritize breakdowns.</p>

              <div className="grid gap-3">
                {[
                  { icon: MapPin, title: "Store Address", lines: ["219-220 Nawabpur, Dhaka-1100", "Bangladesh — Opposite Nawabpur Tower"] },
                  { icon: Phone, title: "Phones", lines: ["+880 1715-078403 (Primary)", "+880 1335-116262 • +880 1816-416867 • 0247114890 (Land)"] },
                  { icon: Mail, title: "Email", lines: ["helalent@gmail.com", "CC: eParts link in message for price match"] },
                ].map(card => (
                  <div key={card.title} className="bg-white border border-[#E2E8F0] rounded-[2px] p-4 flex gap-3.5">
                    <div className="w-10 h-10 bg-[#07224A] rounded-[2px] grid place-items-center shrink-0"><card.icon size={16} className="text-white" /></div>
                    <div>
                      <div className="text-[12px] font-bold tracking-[0.05em] text-[#07224A]">{card.title.toUpperCase()}</div>
                      {card.lines.map(l => <div key={l} className="text-[12px] leading-5 text-[#475569]">{l}</div>)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-[#07224A] rounded-[2px] p-4 text-white flex items-center justify-between gap-3">
                <div className="text-[12px] leading-5">
                  <div className="font-bold tracking-[0.05em]">WORKING HOURS</div>
                  <div className="text-white/70">Saturday — Thursday • 9:30 AM — 8:30 PM • Friday closed</div>
                </div>
                <Clock3 size={18} className="text-[#2d9bf0] shrink-0" />
              </div>

              <div className="rounded-[2px] overflow-hidden border border-[#E2E8F0] bg-white">
                <div className="h-[220px] bg-[#E2E8F0] relative">
                  <iframe title="Nawabpur Dhaka Map" src="https://www.openstreetmap.org/export/embed.html?bbox=90.407%2C23.715%2C90.42%2C23.723&layer=mapnik&marker=23.719%2C90.4135" className="w-full h-full border-0" loading="lazy" />
                  <div className="absolute bottom-2 left-2 bg-white border border-[#E2E8F0] px-2.5 py-1.5 rounded-[2px] text-[11px] font-semibold shadow">Nawabpur Road, Dhaka-1100</div>
                </div>
                <div className="px-3 py-2.5 flex gap-2">
                  <a href="https://www.google.com/maps/search/219+Nawabpur+Dhaka" target="_blank" rel="noreferrer" className="flex-1 h-8 grid place-items-center bg-[#006CB7] text-white text-[11px] font-bold tracking-[0.08em] rounded-[2px]">OPEN IN MAPS</a>
                  <a href="tel:+8801715078403" className="flex-1 h-8 grid place-items-center bg-white border border-[#E2E8F0] text-[11px] font-bold tracking-[0.08em] rounded-[2px]">CALL NOW</a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white border border-[#E2E8F0] rounded-[2px] overflow-hidden">
                <div className="bg-[#07224A] text-white px-6 py-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[12px] font-bold tracking-[0.12em]">SEND ENQUIRY — 207 WALL</div>
                    <div className="text-[11px] text-white/70 truncate">We reply by phone / WhatsApp • {quoteItems.length} items selected</div>
                  </div>
                  {quoteItems.length > 0 && <button onClick={() => setQuoteItems([])} className="shrink-0 text-[11px] font-bold tracking-[0.08em] bg-white/10 border border-white/20 px-3 py-1.5 rounded-[2px]">CLEAR</button>}
                </div>

                {quoteItems.length > 0 && (
                  <div className="mx-6 mt-4 bg-[#EFF6FF] border border-[#DBEAFE] rounded-[2px] p-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-[11px] font-bold tracking-[0.08em] text-[#006CB7]">SELECTED — {quoteItems.length} OF 207</div>
                      <button onClick={() => setShowEnquiry(true)} className="text-[11px] font-bold text-[#006CB7] flex items-center gap-1">VIEW LIST <Eye size={11} /></button>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5 max-h-[110px] overflow-auto pr-1">
                      {quoteItems.map(id => {
                        const p = EPARTS_BEARINGS.find(x => x.api_id === id)
                        return <span key={id} className="inline-flex items-center gap-1.5 bg-white border border-[#DBEAFE] px-2.5 py-1 rounded-full text-xs font-medium font-mono">{p?.sku} <button onClick={() => toggleQuote(id)} className="text-[#94A3B8] hover:text-red-600"><X size={12} /></button></span>
                      })}
                    </div>
                    <div className="mt-2 text-[11px] text-[#475569]">Est. total: <span className="font-bold text-[#07224A]">{fmt(quoteItems.reduce((s, id) => s + (EPARTS_BEARINGS.find(b => b.api_id === id)?.price || 0), 0))}</span> ex. VAT • <span className="text-[#94A3B8]">eParts prices</span></div>
                  </div>
                )}

                <form onSubmit={e => {
                  e.preventDefault()
                  if (!form.name || !form.phone) { setToast("Please enter name & phone"); return }
                  const skus = quoteItems.map(id => EPARTS_BEARINGS.find(b => b.api_id === id)?.sku).filter(Boolean).join(", ")
                  const msg = form.msg || (skus ? `Interested in: ${skus}` : "")
                  console.log("Enquiry", { ...form, msg, skus, quoteItems })
                  setToast(`Enquiry sent${quoteItems.length ? ` for ${quoteItems.length} items` : ""} — we will call you shortly!`)
                  setForm({ name: "", phone: "", email: "", msg: "" })
                  setQuoteItems([])
                }} className="p-6 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <label className="space-y-1.5">
                      <span className="text-[11px] font-bold tracking-[0.08em] text-[#334155]">YOUR NAME *</span>
                      <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Md. Rahman" className="w-full h-11 border border-[#CBD5E1] rounded-[2px] px-3 text-[13px] outline-none focus:border-[#006CB7] focus:ring-2 focus:ring-[#006CB7]/15" />
                    </label>
                    <label className="space-y-1.5">
                      <span className="text-[11px] font-bold tracking-[0.08em] text-[#334155]">PHONE / WHATSAPP *</span>
                      <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+880 1XXX-XXXXXX" className="w-full h-11 border border-[#CBD5E1] rounded-[2px] px-3 text-[13px] outline-none focus:border-[#006CB7] focus:ring-2 focus:ring-[#006CB7]/15" />
                    </label>
                  </div>
                  <label className="space-y-1.5 block">
                    <span className="text-[11px] font-bold tracking-[0.08em] text-[#334155]">EMAIL (OPTIONAL)</span>
                    <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="company@email.com" className="w-full h-11 border border-[#CBD5E1] rounded-[2px] px-3 text-[13px] outline-none focus:border-[#006CB7] focus:ring-2 focus:ring-[#006CB7]/15" />
                  </label>
                  <label className="space-y-1.5 block">
                    <span className="text-[11px] font-bold tracking-[0.08em] text-[#334155]">SKF NO. / EPARTS LINK / MESSAGE</span>
                    <textarea value={form.msg} onChange={e => setForm({ ...form, msg: e.target.value })} rows={4} placeholder="Paste eParts link e.g. https://eparts.com.bd/product/6207-2rs1-... or type: Need 10 pcs 6207-2RS1, 2 pcs 32216 J2, YAR 210-2F" className="w-full border border-[#CBD5E1] rounded-[2px] px-3 py-3 text-[13px] outline-none focus:border-[#006CB7] focus:ring-2 focus:ring-[#006CB7]/15 resize-none" />
                  </label>
                  <button type="submit" className="w-full h-11 bg-[#006CB7] hover:bg-[#005a9a] text-white rounded-[2px] text-[12px] font-bold tracking-[0.08em] flex items-center justify-center gap-2 transition-colors">
                    SEND ENQUIRY {quoteItems.length ? `• ${quoteItems.length} ITEMS` : ""} <Send size={14} />
                  </button>
                  <div className="flex items-center gap-2 text-[11px] text-[#64748B]">
                    <ShieldCheck size={12} className="text-emerald-600" /> Your number is only used to reply to this enquiry.
                  </div>
                </form>
              </div>

              <div className="mt-4 grid sm:grid-cols-3 gap-3">
                {[
                  { t: "WhatsApp fast", d: "+880 1816-416867", href: "https://wa.me/8801816416867" },
                  { t: "Direct call", d: "+880 1715-078403", href: "tel:+8801715078403" },
                  { t: "Landline", d: "0247114890", href: "tel:+880247114890" },
                ].map(c => (
                  <a key={c.t} href={c.href} target="_blank" rel="noreferrer" className="bg-white border border-[#E2E8F0] rounded-[2px] p-3 flex items-center justify-between hover:border-[#006CB7] transition-colors">
                    <div>
                      <div className="text-[11px] font-bold tracking-[0.08em] text-[#006CB7]">{c.t.toUpperCase()}</div>
                      <div className="text-[12px] font-semibold text-[#0f2340]">{c.d}</div>
                    </div>
                    <span className="w-7 h-7 rounded-full bg-[#07224A] grid place-items-center text-white"><ChevronRight size={14} /></span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#061E3C] text-white">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-6 pt-10 pb-6">
          <div className="grid lg:grid-cols-12 gap-8 pb-8 border-b border-white/10">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-[#006CB7] grid place-items-center rounded-[2px]">
                  <div className="w-6 h-6 border-[1.5px] border-white rounded-full grid place-items-center"><div className="w-2 h-2 bg-white rounded-full" /></div>
                </div>
                <div>
                  <div className="text-[14px] font-extrabold tracking-[-0.01em]" style={{ fontFamily: 'Barlow, sans-serif' }}>HELAL ENTERPRISE</div>
                  <div className="text-[10px] tracking-[0.14em] text-white/60 font-semibold">207 SKF BEARINGS • NAWABPUR DHAKA</div>
                </div>
              </div>
              <p className="mt-4 text-[12px] leading-6 text-white/70 max-w-[360px]">Nawabpur's SKF wall since 1992 — 207 SKF listings cloned from eParts Bangladesh with real photos & BDT prices, honest trade pricing, counter verification.</p>
              <div className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold bg-white/10 border border-white/15 px-3 py-2 rounded-[2px]">
                <MapPin size={12} className="text-[#2d9bf0]" /> 219-220 Nawabpur, Dhaka-1100 • helalent@gmail.com
              </div>
              <div className="mt-3 text-[11px] text-white/50">Source: <a href="https://eparts.com.bd/brand/skf/" target="_blank" rel="noreferrer" className="underline hover:text-white">eparts.com.bd/brand/skf</a> • WooCommerce Store API • Images © eParts/SKF</div>
            </div>

            <div className="lg:col-span-2">
              <div className="text-[11px] font-bold tracking-[0.12em] text-white/90">BEARING FAMILIES</div>
              <ul className="mt-3 space-y-2 text-[12px] text-white/70">
                <li><button onClick={() => { setActiveFamily("Deep Groove Ball"); scrollTo(productsRef) }} className="hover:text-white">Deep Groove Ball • 148</button></li>
                <li><button onClick={() => { setActiveFamily("Spherical Roller"); scrollTo(productsRef) }} className="hover:text-white">Spherical Roller • 22</button></li>
                <li><button onClick={() => { setActiveFamily("Housing Units"); scrollTo(productsRef) }} className="hover:text-white">Housing Units • 15</button></li>
                <li><button onClick={() => { setActiveFamily("Cylindrical Roller"); scrollTo(productsRef) }} className="hover:text-white">Cylindrical Roller • 8</button></li>
                <li><button onClick={() => { setActiveFamily("Seals"); scrollTo(productsRef) }} className="hover:text-white">Seals & Lubrication • 9</button></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <div className="text-[11px] font-bold tracking-[0.12em] text-white/90">COMPANY</div>
              <ul className="mt-3 space-y-2 text-[12px] text-white/70">
                <li><button onClick={() => scrollTo(homeRef)} className="hover:text-white">Home</button></li>
                <li><button onClick={() => scrollTo(productsRef)} className="hover:text-white">Products (207)</button></li>
                <li><button onClick={() => scrollTo(aboutRef)} className="hover:text-white">About Us</button></li>
                <li><a href="https://eparts.com.bd/brand/skf/" target="_blank" rel="noreferrer" className="hover:text-white">View Source on eParts</a></li>
              </ul>
            </div>

            <div className="lg:col-span-4">
              <div className="bg-white rounded-[2px] p-4 text-[#07224A]">
                <div className="text-[11px] font-bold tracking-[0.08em] text-[#006CB7]">NEED HELP CHOOSING?</div>
                <div className="mt-1 text-[13px] font-bold">Call the counter — we pick up.</div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <a href="tel:+8801715078403" className="h-9 grid place-items-center bg-[#07224A] text-white rounded-[2px] text-xs font-bold tracking-[0.06em]">+8801715078403</a>
                  <a href="https://wa.me/8801335116262" target="_blank" rel="noreferrer" className="h-9 grid place-items-center bg-[#25D366] text-white rounded-[2px] text-xs font-bold tracking-[0.06em]">WHATSAPP</a>
                </div>
                <div className="mt-2 text-[11px] text-[#64748B]">Sat–Thu 9:30AM–8:30PM • Fri closed • All 4 phones active</div>
              </div>
            </div>
          </div>

          <div className="pt-5 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-white/50">
            <div>© {new Date().getFullYear()} M/S Helal Enterprise — 219-220 Nawabpur, Dhaka. 207 SKF bearings cloned from eParts Bangladesh for demonstration.</div>
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-emerald-400 rounded-full" /> Clone: {EPARTS_BEARINGS.length} live SKF items • Prices in BDT
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile sticky bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E2E8F0] px-3 py-2.5 flex gap-2 shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
        <a href="tel:+8801715078403" className="flex-1 h-11 bg-white border border-[#E2E8F0] rounded-[2px] grid place-items-center text-[#07224A]">
          <span className="flex items-center gap-1.5 text-xs font-bold tracking-[0.06em]"><Phone size={14} className="text-[#006CB7]" /> CALL</span>
        </a>
        <button onClick={() => setShowEnquiry(true)} className="flex-1 h-11 bg-[#07224A] rounded-[2px] grid place-items-center text-white text-xs font-bold tracking-[0.06em] flex items-center justify-center gap-1"><ShoppingCart size={14} /> LIST {quoteItems.length ? `(${quoteItems.length})` : ""}</button>
        <button onClick={() => scrollTo(contactRef)} className="flex-1 h-11 bg-[#006CB7] rounded-[2px] grid place-items-center text-white text-xs font-bold tracking-[0.06em]">ENQUIRY</button>
      </div>

      {/* QUICK VIEW MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div onClick={() => setSelected(null)} className="absolute inset-0 bg-[#061E3C]/70 backdrop-blur-sm" />
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} className="relative bg-white w-full sm:max-w-[740px] max-h-[92vh] sm:max-h-[86vh] overflow-auto rounded-t-[8px] sm:rounded-[4px] border border-[#E2E8F0] shadow-2xl">
              <button onClick={() => setSelected(null)} className="absolute top-3 right-3 w-8 h-8 bg-white border border-[#E2E8F0] rounded-full grid place-items-center hover:bg-[#F8FAFC] z-10 shadow-sm"><X size={14} /></button>
              <div className="grid sm:grid-cols-[340px_1fr] gap-0">
                <div className="h-[300px] sm:h-full sm:min-h-[420px] bg-white relative border-b sm:border-b-0 sm:border-r border-[#F1F5F9] p-4 flex items-center justify-center">
                  <img src={selected.img} alt={selected.sku} className="w-full h-full object-contain cursor-zoom-in" onClick={() => setShowImage(selected.img)} />
                  <div className="absolute top-3 left-3 bg-white border border-[#E2E8F0] px-2.5 py-1 rounded-[2px] text-[11px] font-bold tracking-[0.08em] shadow-sm">{selected.family.toUpperCase()}</div>
                  <div className="absolute bottom-3 left-3 bg-[#07224A] text-white px-2.5 py-1 rounded-[2px] text-[11px] font-mono tracking-wide">{selected.series}</div>
                  <button onClick={() => setShowImage(selected.img)} className="absolute bottom-3 right-3 bg-white border border-[#E2E8F0] px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 shadow-sm"><Eye size={12} /> ZOOM</button>
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold tracking-[0.12em] text-[#006CB7] font-mono">{selected.sku}</span>
                    <span className="text-[#E2E8F0]">•</span>
                    <span className="text-[11px] text-[#64748B]">{selected.origin}</span>
                    <a href={selected.permalink} target="_blank" rel="noreferrer" className="ml-auto inline-flex items-center gap-1 text-[11px] font-bold text-[#006CB7] border border-[#DBEAFE] bg-[#EFF6FF] px-2 py-1 rounded-[2px]">View on eParts <ExternalLink size={10} /></a>
                  </div>
                  <h3 className="mt-1 text-[17px] font-extrabold leading-tight text-[#07224A] line-clamp-3" style={{ fontFamily: 'Barlow, sans-serif' }}>{selected.title}</h3>
                  <p className="mt-2 text-[12px] leading-6 text-[#475569] line-clamp-4">{selected.desc}</p>

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {[
                      { k: "Bore", v: selected.bore ? `${selected.bore} mm` : "—" },
                      { k: "OD", v: selected.od ? `${selected.od} mm` : "—" },
                      { k: "Width", v: selected.width ? `${selected.width} mm` : "—" },
                    ].map(s => (
                      <div key={s.k} className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[2px] p-3 text-center">
                        <div className="text-[10px] font-bold tracking-[0.08em] text-[#64748B]">{s.k.toUpperCase()}</div>
                        <div className="text-[13px] font-bold font-mono text-[#07224A] mt-1">{s.v}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
                    <div className="bg-white border border-[#E2E8F0] rounded-[2px] px-3 py-2.5 flex justify-between"><span className="text-[#64748B] font-semibold">Closure</span><span className="font-bold font-mono text-[#0f2340]">{selected.closure}</span></div>
                    <div className="bg-white border border-[#E2E8F0] rounded-[2px] px-3 py-2.5 flex justify-between"><span className="text-[#64748B] font-semibold">Weight</span><span className="font-bold text-[#0f2340]">{selected.weight}</span></div>
                    <div className="bg-white border border-[#E2E8F0] rounded-[2px] px-3 py-2.5 flex justify-between"><span className="text-[#64748B] font-semibold">Origin</span><span className="font-bold text-[#0f2340]">{selected.origin}</span></div>
                    <div className={`border rounded-[2px] px-3 py-2.5 flex justify-between font-semibold ${selected.stock === "In Stock" ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-amber-50 border-amber-200 text-amber-700"}`}><span>{selected.stock}</span><span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5" /></div>
                  </div>

                  <div className="mt-5 flex items-baseline gap-3 flex-wrap">
                    <span className="text-[24px] font-extrabold text-[#07224A]" style={{ fontFamily: 'Barlow, sans-serif' }}>{fmt(selected.price)}</span>
                    {selected.oldPrice && <span className="text-sm line-through text-[#94A3B8]">{fmt(selected.oldPrice)}</span>}
                    <span className="text-[11px] text-[#94A3B8]">ex. VAT • eParts clone</span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button onClick={() => { toggleQuote(selected.api_id); setShowEnquiry(true) }} className={`h-10 rounded-[2px] text-[11px] font-bold tracking-[0.08em] border ${quoteItems.includes(selected.api_id) ? "bg-emerald-600 text-white border-emerald-600" : "bg-[#006CB7] text-white border-[#006CB7] hover:bg-[#005a9a]"}`}>
                      {quoteItems.includes(selected.api_id) ? "✓ IN LIST — VIEW" : "ADD TO ENQUIRY"}
                    </button>
                    <a href={selected.permalink} target="_blank" rel="noreferrer" className="h-10 grid place-items-center bg-white border border-[#E2E8F0] hover:border-[#07224A] rounded-[2px] text-[11px] font-bold tracking-[0.08em]">VIEW ON EPARTS <ExternalLink size={12} /></a>
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-[11px] text-[#64748B]"><ShieldCheck size={12} className="text-emerald-600" /> SKF genuine • Price as on eParts at scrape time • Bill & warranty at Nawabpur</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* IMAGE LIGHTBOX */}
      <AnimatePresence>
        {showImage && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowImage(null)}>
            <img src={showImage} alt="Preview" className="max-w-full max-h-[90vh] object-contain bg-white rounded-[4px] p-2" />
            <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full grid place-items-center"><X size={18} /></button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ENQUIRY DRAWER */}
      <AnimatePresence>
        {showEnquiry && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex justify-end">
            <div onClick={() => setShowEnquiry(false)} className="absolute inset-0 bg-[#061E3C]/60 backdrop-blur-[2px]" />
            <motion.div initial={{ x: 360 }} animate={{ x: 0 }} exit={{ x: 360 }} transition={{ type: "spring", damping: 28, stiffness: 280 }} className="relative w-[92%] sm:w-[420px] bg-white h-full shadow-2xl flex flex-col border-l border-[#E2E8F0]">
              <div className="bg-[#07224A] text-white px-5 py-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[12px] font-bold tracking-[0.12em] flex items-center gap-2"><ShoppingCart size={14} /> ENQUIRY LIST</div>
                  <div className="text-[11px] text-white/60">{quoteItems.length} of 207 • Total {fmt(quoteItems.reduce((s, id) => s + (EPARTS_BEARINGS.find(b => b.api_id === id)?.price || 0), 0))} <span className="hidden sm:inline">• eParts prices</span></div>
                </div>
                <button onClick={() => setShowEnquiry(false)} className="w-8 h-8 bg-white/10 border border-white/15 rounded-full grid place-items-center hover:bg-white/20"><X size={14} /></button>
              </div>

              <div className="flex-1 overflow-auto p-4 space-y-3">
                {quoteItems.length === 0 ? (
                  <div className="py-16 text-center">
                    <div className="w-12 h-12 bg-[#F1F5F9] border border-[#E2E8F0] rounded-full grid place-items-center mx-auto"><ShoppingCart size={20} className="text-[#94A3B8]" /></div>
                    <div className="mt-3 text-sm font-semibold text-[#334155]">Your enquiry list is empty</div>
                    <div className="text-xs text-[#64748B] mt-1">Add SKF bearings from the 207 wall — then send in one click.</div>
                    <button onClick={() => { setShowEnquiry(false); scrollTo(productsRef) }} className="mt-4 h-9 px-5 bg-[#006CB7] text-white rounded-[2px] text-xs font-bold tracking-[0.08em]">BROWSE 207 SKUs</button>
                  </div>
                ) : (
                  quoteItems.map(id => {
                    const b = EPARTS_BEARINGS.find(x => x.api_id === id)!
                    return (
                      <div key={id} className="flex gap-3 bg-white border border-[#E2E8F0] rounded-[2px] p-3">
                        <img src={b.thumb || b.img} alt={b.sku} className="w-16 h-16 object-contain bg-white border border-[#F1F5F9] rounded-[2px] p-1 shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="text-[10px] font-mono font-bold tracking-[0.08em] text-[#006CB7] truncate">{b.sku}</div>
                          <div className="text-[12px] font-bold leading-4 line-clamp-2 text-[#0f2340]" title={b.title}>{b.title}</div>
                          <div className="text-[11px] font-mono text-[#64748B]">{b.bore ? `${b.bore}×${b.od}×${b.width}` : b.weight} • {b.closure}</div>
                          <div className="text-[12px] font-extrabold text-[#07224A] mt-1">{fmt(b.price)} {b.oldPrice && <span className="font-normal line-through text-[#94A3B8] text-[11px] ml-1">{fmt(b.oldPrice)}</span>}</div>
                        </div>
                        <button onClick={() => toggleQuote(id)} className="w-7 h-7 border border-[#E2E8F0] rounded-full grid place-items-center text-[#94A3B8] hover:text-red-600 hover:border-red-200 shrink-0 self-start"><X size={12} /></button>
                      </div>
                    )
                  })
                )}
              </div>

              <div className="border-t border-[#E2E8F0] p-4 space-y-3 bg-[#F8FAFC]">
                <div className="flex gap-2">
                  <button onClick={() => { setShowEnquiry(false); scrollTo(contactRef) }} disabled={quoteItems.length === 0} className="flex-1 h-11 bg-[#006CB7] disabled:opacity-40 text-white rounded-[2px] text-[11px] font-bold tracking-[0.08em] flex items-center justify-center gap-2">SEND ENQUIRY <Send size={13} /></button>
                  <button onClick={() => setQuoteItems([])} disabled={quoteItems.length === 0} className="h-11 px-4 bg-white border border-[#E2E8F0] disabled:opacity-40 rounded-[2px] text-[11px] font-bold tracking-[0.08em]">CLEAR</button>
                </div>
                <div className="flex gap-2">
                  <a href="https://wa.me/8801816416867" target="_blank" rel="noreferrer" className="flex-1 h-9 bg-[#25D366] text-white rounded-[2px] grid place-items-center text-[11px] font-bold tracking-[0.08em]">WHATSAPP LIST</a>
                  <a href="tel:+8801715078403" className="flex-1 h-9 bg-white border border-[#E2E8F0] rounded-[2px] grid place-items-center text-[11px] font-bold tracking-[0.08em]">CALL NOW</a>
                </div>
                <div className="text-[11px] text-[#64748B] text-center">Prices cloned from eParts • Bill & warranty at Nawabpur counter</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#07224A] text-white px-5 py-3 rounded-[2px] shadow-xl text-sm font-medium flex items-center gap-2 max-w-[90vw]">
            <Check size={16} className="text-emerald-400 shrink-0" /> <span className="truncate">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
