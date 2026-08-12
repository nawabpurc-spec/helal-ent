import { useState, useEffect, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Menu, X, Phone, Mail, MapPin, ArrowRight, ArrowUpRight,
  ShieldCheck, Package, Wrench, Droplets, Settings2, Cog,
  Clock3, Award, Truck, Factory, ChevronRight, Check, Quote,
  Timer, Layers, Globe2, FileCheck2, Send, Building2, Eye,
  SlidersHorizontal, Star, Info, ShoppingCart, ChevronLeft, Grid3X3, List, Heart
} from 'lucide-react'
import { BEARINGS, type Bearing } from './data/bearings'

const CATEGORIES = [
  { name: "Deep Groove Ball", icon: Cog, desc: "6000 / 6200 / 6300 series — motors, fans, pumps & textile spindles.", count: "78 SKUs" },
  { name: "Angular Contact", icon: Settings2, desc: "7200 / 7300 & double row — spindles & pumps.", count: "12 SKUs" },
  { name: "Self-Aligning Ball", icon: Layers, desc: "1200 / 2200 series — compensates shaft misalignment.", count: "6 SKUs" },
  { name: "Cylindrical Roller", icon: Factory, desc: "NU / NJ / N — heavy radial load, high speed.", count: "18 SKUs" },
  { name: "Tapered Roller", icon: Wrench, desc: "302 / 303 / 320 / 322 — wheels, gearboxes & axles.", count: "24 SKUs" },
  { name: "Spherical Roller", icon: Globe2, desc: "222 / 223 / 213 & CARB — crushers, screens & kilns.", count: "18 SKUs" },
]

const STATS = [
  { k: "32+", l: "Years serving Nawabpur" },
  { k: "15k+", l: "Industrial customers" },
  { k: "6k+", l: "SKUs in ready stock" },
  { k: "24H", l: "Dhaka delivery" },
]

const FAMILIES = ["All", "Deep Groove Ball", "Angular Contact", "Self-Aligning Ball", "Cylindrical Roller", "Tapered Roller", "Spherical Roller", "Needle Roller", "Thrust Ball", "Thrust Roller", "Housing Units"] as const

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
  const [selected, setSelected] = useState<Bearing | null>(null)
  const [showEnquiry, setShowEnquiry] = useState(false)

  const productsRef = useRef<HTMLDivElement>(null)
  const contactRef = useRef<HTMLDivElement>(null)
  const aboutRef = useRef<HTMLDivElement>(null)
  const homeRef = useRef<HTMLDivElement>(null)

  const scrollTo = (r: React.RefObject<HTMLDivElement | null>) => {
    r.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    setMobileOpen(false)
  }

  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(null), 2800); return () => clearTimeout(t) } }, [toast])
  useEffect(() => { setPage(1) }, [q, activeFamily, stockOnly, sortBy, perPage])
  useEffect(() => {
    if (selected) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [selected])

  const filtered = useMemo(() => {
    let arr = [...BEARINGS]
    if (q) {
      const qq = q.toLowerCase()
      arr = arr.filter(b => b.sku.toLowerCase().includes(qq) || b.name.toLowerCase().includes(qq) || b.family.toLowerCase().includes(qq) || b.series.toLowerCase().includes(qq) || String(b.bore).includes(qq))
    }
    if (activeFamily !== "All") arr = arr.filter(b => b.family === activeFamily)
    if (stockOnly) arr = arr.filter(b => b.stock === "In Stock")
    if (sortBy === "price-asc") arr.sort((a, b) => a.price - b.price)
    if (sortBy === "price-desc") arr.sort((a, b) => b.price - a.price)
    if (sortBy === "bore-asc") arr.sort((a, b) => a.bore - b.bore)
    return arr
  }, [q, activeFamily, stockOnly, sortBy])

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const pageItems = useMemo(() => filtered.slice((page - 1) * perPage, page * perPage), [filtered, page, perPage])

  const toggleQuote = (id: number) => {
    setQuoteItems(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
    const isAdding = !quoteItems.includes(id)
    setToast(isAdding ? "Added to enquiry list" : "Removed from enquiry")
  }

  const fmt = (n: number) => "৳ " + n.toLocaleString('en-BD')

  return (
    <div className="min-h-screen bg-white text-[#0f2340] antialiased" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Barlow:wght@600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@600&display=swap');`}</style>

      {/* TOP BAR */}
      <div className="bg-[#061E3C] text-white text-[11px] leading-none">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-6 h-9 flex items-center justify-between gap-4">
          <div className="hidden md:flex items-center gap-5 text-white/80">
            <span className="flex items-center gap-2"><MapPin size={12} className="text-[#2d9bf0]" /> 219-220 Nawabpur, Dhaka-1100, Bangladesh</span>
            <span className="w-px h-3 bg-white/20" />
            <span className="flex items-center gap-2"><Mail size={12} className="text-[#2d9bf0]" /> helalent@gmail.com</span>
            <span className="hidden xl:inline-flex items-center gap-2 bg-[#0E3A6B] border border-white/10 px-2.5 py-1 rounded-[2px] text-[10px] tracking-[0.08em] font-bold">210 SKF BEARINGS • LIVE STOCK</span>
          </div>
          <div className="flex items-center gap-3 md:gap-5 w-full md:w-auto justify-between md:justify-end">
            <span className="flex items-center gap-2 text-white/90 font-medium tracking-wide"><Phone size={12} className="text-[#2d9bf0]" /> +880 1715-078403</span>
            <span className="hidden sm:inline-flex items-center gap-3 text-white/70">
              <span className="w-px h-3 bg-white/20" /> +880 1335-116262
              <span className="w-px h-3 bg-white/20" /> +880 1816-416867
            </span>
            <span className="hidden lg:inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3 py-1.5 rounded-[2px] text-[10px] tracking-[0.12em] font-semibold">
              <Clock3 size={11} /> SAT—THU 9:30 AM — 8:30 PM
            </span>
          </div>
        </div>
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#E3EAF4] backdrop-blur supports-[backdrop-filter]:bg-white/95">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-6 h-[68px] flex items-center justify-between gap-4 lg:gap-6">
          <button onClick={() => scrollTo(homeRef)} className="flex items-center gap-3 shrink-0 text-left">
            <div className="w-10 h-10 bg-[#006CB7] flex items-center justify-center rounded-[2px]">
              <div className="w-7 h-7 border-[1.8px] border-white rounded-full flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-white rounded-full" />
              </div>
            </div>
            <div className="leading-none hidden sm:block">
              <div className="font-extrabold tracking-[-0.02em] text-[18px]" style={{ fontFamily: 'Barlow, sans-serif' }}>
                <span className="text-[#07224A]">HELAL</span> <span className="text-[#006CB7]">ENTERPRISE</span>
              </div>
              <div className="text-[10px] tracking-[0.18em] font-semibold text-[#6B7A90] mt-[1px]">NAWABPUR • SINCE 1992 • SKF SPECIALIST</div>
            </div>
            <div className="leading-none sm:hidden">
              <div className="font-extrabold text-[15px]" style={{ fontFamily: 'Barlow, sans-serif' }}><span className="text-[#07224A]">HELAL</span> <span className="text-[#006CB7]">ENTERPRISE</span></div>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-semibold tracking-[0.02em] shrink-0">
            {[{ l: "Home", r: homeRef }, { l: "Bearings (210)", r: productsRef }, { l: "About", r: aboutRef }, { l: "Contact", r: contactRef }].map(n => (
              <button key={n.l} onClick={() => scrollTo(n.r)} className="relative py-2 text-[#24324d] hover:text-[#006CB7] transition-colors group">
                {n.l}
                <span className="absolute left-0 -bottom-[18px] h-[3px] w-0 bg-[#006CB7] group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 flex-1 lg:flex-none justify-end">
            <div className="hidden md:flex items-center gap-2 bg-[#F1F5F9] border border-[#E2E8F0] rounded-[2px] px-3 h-9 w-[320px] lg:w-[300px] xl:w-[360px] shrink-0">
              <Search size={14} className="text-[#64748B] shrink-0" />
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by SKF no., family, bore... e.g. 6205, 22207, SY 30" className="bg-transparent outline-none text-[13px] w-full placeholder:text-[#94A3B8]" />
              {q && <button onClick={() => setQ("")} className="text-[#94A3B8] hover:text-[#0f2340]"><X size={14} /></button>}
            </div>

            <button onClick={() => setShowEnquiry(true)} className="relative hidden sm:inline-flex items-center gap-2 bg-[#07224A] hover:bg-[#0a2f63] text-white px-4 h-9 rounded-[2px] text-[12px] font-bold tracking-[0.06em] transition-colors shrink-0">
              <ShoppingCart size={14} /> ENQUIRY {quoteItems.length > 0 && <span className="bg-[#006CB7] px-1.5 py-0.5 rounded-full text-[10px] leading-none">{quoteItems.length}</span>}
            </button>
            <button onClick={() => scrollTo(contactRef)} className="hidden xl:inline-flex items-center gap-2 bg-[#006CB7] hover:bg-[#005a9a] text-white px-5 h-9 rounded-[2px] text-[12px] font-bold tracking-[0.08em] transition-colors shrink-0">
              GET QUOTE <ArrowUpRight size={14} />
            </button>
            <button onClick={() => setMobileOpen(v => !v)} className="lg:hidden w-9 h-9 grid place-items-center border border-[#E2E8F0] rounded-[2px] bg-white shrink-0">
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <div className="hidden lg:block border-t border-[#EDF2F7] bg-[#F8FAFC]">
          <div className="max-w-[1360px] mx-auto px-6 h-9 flex items-center gap-5 text-[11px] font-semibold tracking-[0.08em] text-[#475569] overflow-hidden">
            <span className="flex items-center gap-2 text-[#006CB7] shrink-0"><ShieldCheck size={13} /> AUTHORIZED SKF RANGE</span>
            <span className="w-px h-4 bg-[#E2E8F0] shrink-0" />
            <div className="flex items-center gap-3 truncate">
              <span>SKF</span><span className="text-[#CBD5E1]">•</span><span>6200 / 6300</span><span className="text-[#CBD5E1]">•</span><span>222 / 223</span><span className="text-[#CBD5E1]">•</span><span>TAPERED 302 / 320</span><span className="text-[#CBD5E1]">•</span><span>NU / NJ</span><span className="text-[#CBD5E1]">•</span><span>Y-BEARINGS</span>
            </div>
            <span className="ml-auto hidden xl:flex items-center gap-2 text-[#0f2340] shrink-0"><Truck size={13} className="text-[#006CB7]" /> Same-day Dhaka • Courier nationwide</span>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="lg:hidden border-t border-[#E2E8F0] bg-white overflow-hidden">
              <div className="px-4 py-4 space-y-3">
                <div className="flex items-center gap-2 bg-[#F1F5F9] border border-[#E2E8F0] rounded-[2px] px-3 h-10">
                  <Search size={14} className="text-[#64748B]" />
                  <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search 210 bearings..." className="bg-transparent outline-none text-sm w-full" />
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2">
                  {["Home", "Bearings", "About", "Contact"].map(l => (
                    <button key={l} onClick={() => scrollTo(l === "Home" ? homeRef : l === "Bearings" ? productsRef : l === "About" ? aboutRef : contactRef)} className="h-11 border border-[#E2E8F0] rounded-[2px] text-sm font-semibold bg-[#F8FAFC]">{l}</button>
                  ))}
                </div>
                <button onClick={() => setShowEnquiry(true)} className="w-full h-11 bg-[#07224A] text-white font-bold tracking-[0.08em] text-xs rounded-[2px] flex items-center justify-center gap-2"><ShoppingCart size={14} /> ENQUIRY LIST ({quoteItems.length})</button>
                <div className="text-[11px] text-[#64748B] leading-relaxed pt-2 border-t border-[#EDF2F7]">219-220 Nawabpur, Dhaka • helalent@gmail.com • +880 247114890 • 210 SKF bearings in stock</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}
      <div ref={homeRef} className="scroll-mt-28">
        <section className="max-w-[1360px] mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-0 mt-6 lg:mt-8 border border-[#E3EAF4] bg-white overflow-hidden rounded-[2px]">
            <div className="px-6 lg:px-10 py-8 lg:py-10 flex flex-col justify-center">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="w-8 h-[2px] bg-[#006CB7]" />
                <span className="text-[11px] font-bold tracking-[0.18em] text-[#006CB7]">210 ORIGINAL SKF BEARINGS • NAWABPUR DHAKA</span>
              </div>
              <h1 className="text-[32px] lg:text-[44px] font-extrabold leading-[0.95] tracking-[-0.03em] text-[#07224A]" style={{ fontFamily: 'Barlow, sans-serif' }}>
                EVERY SKF<br />
                <span className="text-[#006CB7]">BEARING YOU</span><br />
                NEED. ON THE SHELF.
              </h1>
              <p className="mt-4 text-[14px] leading-6 text-[#475569] max-w-[540px]">
                M/S Helal Enterprise — Nawabpur's SKF specialist since 1992. <span className="font-semibold text-[#0f2340]">210 line items</span> cloned from the full SKF range: Deep Groove 6000/6200/6300, Tapered 302/320, Spherical 222/223, Cylindrical NU/NJ, Pillow Blocks SY/FY & more. Genuine, boxed, bill provided.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => scrollTo(productsRef)} className="inline-flex items-center gap-2 bg-[#006CB7] hover:bg-[#005a9a] text-white px-6 h-11 rounded-[2px] text-[12px] font-bold tracking-[0.08em] transition-colors">
                  BROWSE 210 BEARINGS <ArrowRight size={14} />
                </button>
                <button onClick={() => { setQ("6205"); scrollTo(productsRef) }} className="inline-flex items-center gap-2 bg-white border border-[#CBD5E1] hover:border-[#94A3B8] px-6 h-11 rounded-[2px] text-[12px] font-bold tracking-[0.08em] text-[#0f2340]">
                  POPULAR: 6205 <Search size={14} className="text-[#006CB7]" />
                </button>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {["6205-2RS1", "30207", "22207 E", "NU 306", "SY 30 TF", "6305"].map(code => (
                  <button key={code} onClick={() => { setQ(code.split(" ")[0]); scrollTo(productsRef) }} className="text-[11px] font-mono font-semibold bg-[#F1F5F9] border border-[#E2E8F0] hover:border-[#006CB7] hover:text-[#006CB7] px-2.5 py-1.5 rounded-[2px] transition-colors">{code}</button>
                ))}
                <span className="text-[11px] text-[#94A3B8] py-1.5">— tap to search</span>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#EDF2F7] pt-6 max-w-[540px]">
                {[
                  { icon: ShieldCheck, t: "100% Genuine", d: "SKF box & bill" },
                  { icon: Timer, t: "210 SKUs", d: "Ready stock" },
                  { icon: FileCheck2, t: "Trade Price", d: "Factory rate" },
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

            <div className="relative bg-[#0A2A5E] lg:min-h-[540px] overflow-hidden">
              <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80" alt="Bearings" className="absolute inset-0 w-full h-full object-cover opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061E3C]/85 via-[#0A2A5E]/25 to-transparent" />
              <div className="absolute top-4 right-4 hidden lg:flex items-center gap-2 bg-white/95 backdrop-blur px-3 py-2 rounded-[2px] border border-white/60 shadow">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[11px] font-bold tracking-[0.08em] text-[#0f2340]">210 BEARINGS • LIVE</span>
              </div>
              <div className="absolute bottom-4 lg:bottom-6 left-4 right-4 lg:left-6 lg:right-6 bg-white rounded-[2px] border border-white/20 shadow-[0_12px_40px_rgba(0,0,0,0.25)] overflow-hidden">
                <div className="grid grid-cols-3 divide-x divide-[#EDF2F7]">
                  {STATS.slice(0, 3).map(s => (
                    <div key={s.k} className="px-3 lg:px-4 py-3 lg:py-4 text-center">
                      <div className="text-[18px] lg:text-[20px] font-extrabold tracking-[-0.02em] text-[#07224A]" style={{ fontFamily: 'Barlow, sans-serif' }}>{s.k}</div>
                      <div className="text-[10px] font-semibold tracking-[0.08em] text-[#64748B] leading-tight mt-0.5">{s.l}</div>
                    </div>
                  ))}
                </div>
                <div className="bg-[#07224A] text-white px-4 py-3 flex items-center justify-between">
                  <span className="text-[11px] tracking-[0.12em] font-semibold text-white/90">219-220 NAWABPUR — DOUBLE FRONT STORE</span>
                  <a href="https://www.google.com/maps/search/219+Nawabpur+Dhaka" target="_blank" rel="noreferrer" className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] bg-white text-[#07224A] px-3 py-1.5 rounded-[2px]"><MapPin size={12} /> MAP <ChevronRight size={12} /></a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { t: "Correct dimensions", d: "Bore × OD × Width checked per SKF cat." },
              { t: "Sealed & open variants", d: "2RS1 / 2Z / Open as per application" },
              { t: "C3 & standard clearance", d: "For hot motors & gearboxes" },
              { t: "Pillow blocks too", d: "SY / FY / TU complete units" },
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
        </section>
      </div>

      {/* FAMILIES */}
      <section className="mt-12 lg:mt-16 bg-[#F8FAFC] border-y border-[#E3EAF4]">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-6 py-10 lg:py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#006CB7]" />
                <span className="text-[11px] font-bold tracking-[0.18em] text-[#006CB7]">BEARING FAMILIES • 210 ITEMS</span>
              </div>
              <h2 className="mt-3 text-[28px] lg:text-[34px] font-extrabold tracking-[-0.02em] leading-none text-[#07224A]" style={{ fontFamily: 'Barlow, sans-serif' }}>
                PICK BY FAMILY — OR SEARCH BY NUMBER
              </h2>
            </div>
            <div className="flex items-center gap-2 text-[12px]">
              <span className="hidden sm:inline text-[#64748B]">210 SKF bearings indexed</span>
              <span className="inline-flex items-center gap-1.5 bg-white border border-[#E2E8F0] px-3 py-1.5 rounded-[2px] font-mono text-[#07224A]"><Star size={12} className="text-amber-500" /> SKF GENUINE</span>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CATEGORIES.map(c => (
              <button key={c.name} onClick={() => { setActiveFamily(c.name); scrollTo(productsRef) }} className={`group text-left bg-white border rounded-[2px] p-5 flex gap-4 transition-all hover:shadow-[0_8px_20px_rgba(7,34,74,0.08)] ${activeFamily === c.name ? "border-[#006CB7] ring-2 ring-[#006CB7]/15" : "border-[#E2E8F0] hover:border-[#006CB7]"}`}>
                <div className={`w-12 h-12 rounded-[2px] border grid place-items-center shrink-0 transition-colors ${activeFamily === c.name ? "bg-[#006CB7] border-[#006CB7] text-white" : "bg-[#EFF6FF] border-[#DBEAFE] text-[#006CB7] group-hover:bg-[#006CB7] group-hover:text-white"}`}>
                  <c.icon size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-extrabold tracking-[-0.01em] text-[#07224A] flex items-center gap-1.5">{c.name} <ArrowUpRight size={12} className="text-[#94A3B8] group-hover:text-[#006CB7]" /></div>
                  <div className="text-[12px] leading-5 text-[#64748B] mt-1">{c.desc}</div>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] bg-[#EFF6FF] border border-[#DBEAFE] text-[#006CB7] px-2 py-1 rounded-[2px]">{c.count}</div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { n: "Housing Units", d: "SY / FY / TU + Inserts YAR", c: "18 SKUs" },
              { n: "Needle Roller", d: "HK / NK / NA drawn & machined", c: "9 SKUs" },
              { n: "Thrust Bearings", d: "511 / 512 / 811 axial load", c: "10 SKUs" },
              { n: "Spherical + CARB", d: "222 / 223 / CARB toroidal", c: "18 SKUs" },
            ].map(x => (
              <button key={x.n} onClick={() => { setActiveFamily(x.n === "Housing Units" ? "Housing Units" : x.n.includes("Needle") ? "Needle Roller" : x.n.includes("Thrust") ? "Thrust Ball" : "Spherical Roller"); scrollTo(productsRef) }} className="text-left bg-white border border-[#E2E8F0] hover:border-[#006CB7] rounded-[2px] px-4 py-3">
                <div className="text-[12px] font-bold text-[#07224A]">{x.n}</div>
                <div className="text-[11px] text-[#64748B]">{x.d}</div>
                <div className="mt-2 text-[11px] font-bold tracking-[0.08em] text-[#006CB7]">{x.c}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CATALOG */}
      <section ref={productsRef} className="scroll-mt-28 max-w-[1360px] mx-auto px-4 lg:px-6 py-8 lg:py-10">
        {/* Toolbar */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <h3 className="text-[20px] lg:text-[22px] font-extrabold tracking-[-0.02em] text-[#07224A] flex items-center gap-2" style={{ fontFamily: 'Barlow, sans-serif' }}>
                SKF BEARING CATALOG — 210 ITEMS <span className="hidden sm:inline-flex items-center gap-1 bg-[#EFF6FF] border border-[#DBEAFE] text-[#006CB7] px-2 py-1 rounded-[2px] text-[11px] tracking-[0.08em]">EPARTS STYLE GRID</span>
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-[12px] text-[#64748B]">
                <span>Showing <span className="font-bold text-[#0f2340]">{filtered.length === 0 ? 0 : (page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)}</span> of <span className="font-bold text-[#0f2340]">{filtered.length}</span> bearings</span>
                {activeFamily !== "All" && <span className="inline-flex items-center gap-1 bg-[#07224A] text-white px-2 py-1 rounded-full text-[11px]">{activeFamily} <button onClick={() => setActiveFamily("All")}><X size={10} /></button></span>}
                {q && <span className="inline-flex items-center gap-1 bg-white border px-2 py-1 rounded-full text-[11px]">“{q}” <button onClick={() => setQ("")}><X size={10} /></button></span>}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 bg-white border border-[#E2E8F0] rounded-[2px] p-1">
                <button onClick={() => setViewMode("grid")} className={`w-7 h-7 grid place-items-center rounded-[2px] ${viewMode === "grid" ? "bg-[#07224A] text-white" : "text-[#64748B]"}`}><Grid3X3 size={14} /></button>
                <button onClick={() => setViewMode("list")} className={`w-7 h-7 grid place-items-center rounded-[2px] ${viewMode === "list" ? "bg-[#07224A] text-white" : "text-[#64748B]"}`}><List size={14} /></button>
              </div>

              <div className="flex items-center gap-2 bg-white border border-[#E2E8F0] rounded-[2px] px-2 h-9">
                <SlidersHorizontal size={13} className="text-[#64748B]" />
                <select value={sortBy} onChange={e => setSortBy(e.target.value as any)} className="bg-transparent text-[12px] font-semibold outline-none">
                  <option value="relevance">Sort: Relevance</option>
                  <option value="price-asc">Price: Low → High</option>
                  <option value="price-desc">Price: High → Low</option>
                  <option value="bore-asc">Bore: Small → Large</option>
                </select>
              </div>

              <label className="flex items-center gap-2 bg-white border border-[#E2E8F0] rounded-[2px] px-3 h-9 text-[12px] font-semibold cursor-pointer select-none">
                <input type="checkbox" checked={stockOnly} onChange={e => setStockOnly(e.target.checked)} className="accent-[#006CB7]" /> In Stock only
              </label>

              <select value={perPage} onChange={e => setPerPage(Number(e.target.value))} className="bg-white border border-[#E2E8F0] rounded-[2px] h-9 px-2 text-[12px] font-semibold outline-none">
                <option value={24}>24 / page</option>
                <option value={48}>48 / page</option>
                <option value={60}>60 / page</option>
                <option value={210}>Show all 210</option>
              </select>
            </div>
          </div>

          {/* Family chips */}
          <div className="flex gap-2 overflow-auto pb-1 scrollbar-none -mx-1 px-1">
            {FAMILIES.map(f => (
              <button key={f} onClick={() => setActiveFamily(f)} className={`whitespace-nowrap px-3.5 h-8 rounded-full text-[11px] font-bold tracking-[0.06em] border transition-colors ${activeFamily === f ? "bg-[#006CB7] text-white border-[#006CB7]" : "bg-white text-[#475569] border-[#E2E8F0] hover:border-[#94A3B8]"}`}>
                {f.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Mobile search duplicate for small */}
          <div className="md:hidden flex items-center gap-2 bg-white border border-[#E2E8F0] rounded-[2px] px-3 h-10">
            <Search size={14} className="text-[#64748B]" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search SKF number, e.g. 6205-2RS1, 22207" className="bg-transparent outline-none text-sm w-full" />
          </div>
        </div>

        {/* Grid */}
        <div className={`mt-6 ${viewMode === "grid" ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-6 gap-3 lg:gap-4" : "grid gap-3"}`}>
          {pageItems.map(p => (
            <div key={p.id} className={`group bg-white border border-[#E2E8F0] hover:border-[#B9C9E2] hover:shadow-[0_8px_24px_rgba(7,34,74,0.08)] rounded-[2px] overflow-hidden flex ${viewMode === "list" ? "flex-row" : "flex-col"} transition-all`}>
              <div className={`relative bg-[#F8FAFC] overflow-hidden shrink-0 ${viewMode === "list" ? "w-[140px] sm:w-[180px] h-[140px] sm:h-[160px]" : "h-[148px] sm:h-[160px]"}`}>
                <img src={p.img} alt={p.sku} className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-2 left-2 flex flex-col gap-1 items-start">
                  <span className="text-[10px] font-bold tracking-[0.06em] bg-white border border-[#E2E8F0] px-2 py-1 rounded-[2px] shadow-sm">{p.family.toUpperCase()}</span>
                  {p.oldPrice && <span className="text-[10px] font-bold bg-amber-400 text-[#07224A] px-2 py-1 rounded-[2px]">SAVE ৳ {(p.oldPrice - p.price).toLocaleString()}</span>}
                </div>
                <div className="absolute top-2 right-2 flex gap-1">
                  <button onClick={() => setSelected(p)} className="w-7 h-7 bg-white/95 backdrop-blur border border-[#E2E8F0] rounded-full grid place-items-center hover:bg-white shadow"><Eye size={13} className="text-[#334155]" /></button>
                  <button onClick={() => toggleQuote(p.id)} className={`w-7 h-7 rounded-full grid place-items-center border shadow ${quoteItems.includes(p.id) ? "bg-emerald-600 border-emerald-600 text-white" : "bg-white/95 border-[#E2E8F0] text-[#94A3B8] hover:text-[#006CB7]"}`}><Heart size={13} className={quoteItems.includes(p.id) ? "fill-white" : ""} /></button>
                </div>
                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-2">
                  <span className={`text-[10px] font-bold tracking-[0.06em] px-2 py-1 rounded-[2px] border shadow-sm ${p.stock === "In Stock" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : p.stock === "Low Stock" ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-[#EFF6FF] text-[#006CB7] border-[#DBEAFE]"}`}>{p.stock.toUpperCase()}</span>
                  <span className="hidden sm:inline text-[10px] font-mono bg-[#07224A] text-white px-2 py-1 rounded-[2px]">{p.series}</span>
                </div>
              </div>

              <div className={`p-3 flex flex-col flex-1 ${viewMode === "list" ? "min-w-0" : ""}`}>
                <div className="text-[10px] font-bold tracking-[0.1em] text-[#006CB7] font-mono">{p.sku}</div>
                <div className="mt-1 text-[12px] font-bold leading-4 text-[#0f2340] line-clamp-2 min-h-[32px]">{p.name}</div>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  <span className="text-[11px] font-mono bg-[#F1F5F9] border border-[#E2E8F0] px-1.5 py-0.5 rounded-[2px]">{p.bore} × {p.od} × {p.width} mm</span>
                  <span className="text-[11px] bg-white border border-[#E2E8F0] px-1.5 py-0.5 rounded-[2px]">{p.closure}</span>
                  <span className="text-[11px] text-[#64748B]">{p.weight}</span>
                </div>
                <div className="mt-2 text-[11px] leading-4 text-[#64748B] line-clamp-2 hidden sm:block">{p.desc}</div>

                <div className="mt-auto pt-3 flex items-end justify-between gap-2">
                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-[15px] font-extrabold tracking-[-0.02em] text-[#07224A]" style={{ fontFamily: 'Barlow, sans-serif' }}>{fmt(p.price)}</span>
                      {p.oldPrice && <span className="text-[11px] line-through text-[#94A3B8]">{fmt(p.oldPrice)}</span>}
                    </div>
                    <div className="text-[10px] text-[#94A3B8] leading-none">ex. VAT • {p.origin}</div>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <button onClick={() => toggleQuote(p.id)} className={`h-8 px-3 rounded-[2px] text-[11px] font-bold tracking-[0.06em] border transition-colors ${quoteItems.includes(p.id) ? "bg-emerald-600 text-white border-emerald-600" : "bg-[#006CB7] text-white border-[#006CB7] hover:bg-[#005a9a]"}`}>
                      {quoteItems.includes(p.id) ? "✓ ADDED" : "ADD"}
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
            <div className="mt-2 text-sm font-semibold text-[#334155]">No bearings match “{q}” in {activeFamily}</div>
            <button onClick={() => { setQ(""); setActiveFamily("All"); setStockOnly(false) }} className="mt-3 text-xs font-bold tracking-[0.08em] text-[#006CB7]">CLEAR ALL FILTERS</button>
          </div>
        )}

        {/* Pagination */}
        {filtered.length > 0 && (
          <div className="mt-8 flex flex-col lg:flex-row items-center justify-between gap-4 border-t border-[#EDF2F7] pt-6">
            <div className="text-[12px] text-[#64748B]">Page <span className="font-bold text-[#0f2340]">{page}</span> of <span className="font-bold text-[#0f2340]">{totalPages}</span> • {filtered.length} bearings • {quoteItems.length} in enquiry</div>
            <div className="flex items-center gap-1">
              <button disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))} className="w-9 h-9 grid place-items-center bg-white border border-[#E2E8F0] rounded-[2px] disabled:opacity-40"><ChevronLeft size={16} /></button>
              {Array.from({ length: Math.min(7, totalPages) }, (_, i) => {
                let n = i + 1
                if (totalPages > 7) {
                  if (page > 4 && i === 0) n = 1
                  else if (page > 4 && i === 1) return <span key="dots1" className="px-2 text-[#94A3B8]">…</span>
                  else if (page <= 4) n = i + 1
                  else if (i >= 5) n = totalPages - (6 - i)
                  else n = page - 2 + i
                }
                const active = n === page
                return (
                  <button key={i} onClick={() => setPage(n)} className={`min-w-9 h-9 px-3 grid place-items-center rounded-[2px] text-[13px] font-bold border ${active ? "bg-[#07224A] text-white border-[#07224A]" : "bg-white border-[#E2E8F0] hover:border-[#94A3B8] text-[#334155]"}`}>
                    {n}
                  </button>
                )
              })}
              <button disabled={page === totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))} className="w-9 h-9 grid place-items-center bg-white border border-[#E2E8F0] rounded-[2px] disabled:opacity-40"><ChevronRight size={16} /></button>
            </div>
            <button onClick={() => scrollTo(contactRef)} className="h-9 px-5 bg-white border border-[#E2E8F0] hover:border-[#07224A] rounded-[2px] text-[11px] font-bold tracking-[0.08em] flex items-center gap-2">SEND ENQUIRY LIST ({quoteItems.length}) <Send size={12} /></button>
          </div>
        )}

        <div className="mt-6 bg-[#07224A] rounded-[2px] p-4 lg:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-white">
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-[2px] bg-white/10 border border-white/15 grid place-items-center shrink-0"><Factory size={16} /></div>
            <div>
              <div className="text-[13px] font-bold tracking-[-0.01em]">Can't find the exact SKF number?</div>
              <div className="text-[12px] text-white/70 leading-5">WhatsApp a photo of the old bearing / nameplate — we cross-reference 210 SKUs and indent non-stock in 7–14 days.</div>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <button onClick={() => scrollTo(contactRef)} className="h-9 px-5 bg-white text-[#07224A] rounded-[2px] text-[11px] font-bold tracking-[0.08em]">SEND PHOTO</button>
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
              <p className="mt-4 text-[13px] leading-6 text-[#475569]">210 SKF numbers means we can match your old bearing on the spot — and tell you when a cheaper interchangeable will do.</p>

              <div className="mt-8 space-y-4">
                {[
                  { icon: Award, title: "Authenticity first", desc: "SKF boxed stock from authorized importers. Markings, clearance & packaging verified." },
                  { icon: Wrench, title: "Measure & match", desc: "Bring the sample. We mic bore/OD/width and suggest exact or interchangeable alternatives." },
                  { icon: Truck, title: "Stock that saves downtime", desc: "Deepest Nawabpur stock of fast-movers. Indent from Chittagong in 7–14 days." },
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
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="bg-white rounded-[2px] px-4 py-3 flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#006CB7] rounded-[2px] grid place-items-center"><Building2 size={16} className="text-white" /></div>
                    <div>
                      <div className="text-[11px] font-bold tracking-[0.08em] text-[#006CB7]">VISIT & VERIFY</div>
                      <div className="text-[13px] font-extrabold text-[#07224A]">Touch, measure, compare</div>
                    </div>
                  </div>
                  <div className="hidden sm:flex w-10 h-10 bg-white rounded-full items-center justify-center"><ArrowUpRight size={16} className="text-[#07224A]" /></div>
                </div>
              </div>

              {[
                { k: "SKF series stocked", v: "6000 • 6200 • 6300 • 6800 • 6900 • 7200 • NU/NJ • 302/303/320 • 222/223 • SY/FY" },
                { k: "Industries served", v: "Textile • Jute • Steel • Cement • Paper • Rice Mills • Workshop & Lathe" },
                { k: "Services", v: "Bearing fitting • Seal selection • Bulk indent • Transport booking nationwide" },
                { k: "Payment", v: "Cash • Bank transfer • LC for indent • Credit for regular factories" },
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
                  <div className="text-[11px] text-white/60">Nawabpur, Dhaka — 210 SKF SKUs</div>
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
                M/S Helal Enterprise started as a small counter on Nawabpur Road in 1992, serving nearby lathe workshops and textile spare dealers. Today we occupy <span className="font-semibold text-[#07224A]">219-220 Nawabpur</span> — a double-front store with deep godown stock for Dhaka's industrial belt.
                <br /><br />
                We now list <span className="font-bold text-[#006CB7]">210 SKF bearings</span> — covering every major family from miniature 6000 series to large Spherical 22213. Each listing shows authentic SKF designation, exact bore×OD×width, closure (Open / 2RS1 / 2Z), weight and Nawabpur trade price. For non-stock indent, we source via Chittagong in 7–14 days.
                <br /><br />
                Technical honesty is our edge: if a 6205-2RS1 will do, we won't push a costlier C3. If you need C3 for a hot motor, we say so. Counter staff mic every returned sample to confirm the number before billing.
              </p>

              <div className="mt-8 grid sm:grid-cols-3 gap-4">
                {[
                  { y: "1992", t: "Started at Nawabpur", d: "Single shutter, bicycle deliveries" },
                  { y: "2008", t: "Double store 219-220", d: "Expanded to power transmission" },
                  { y: "2025", t: "210 SKF SKUs online", d: "Full catalog with live stock" },
                ].map(step => (
                  <div key={step.y} className="border-l-2 border-[#006CB7] pl-4 py-1">
                    <div className="text-[11px] font-bold tracking-[0.12em] text-[#006CB7]">{step.y}</div>
                    <div className="text-[13px] font-bold text-[#07224A] mt-1">{step.t}</div>
                    <div className="text-[11px] text-[#64748B] mt-1">{step.d}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {["Genuine Bill Provided", "210 SKF Boxes In Stock", "Bulk discount for factories", "Transport to any district"].map(tag => (
                  <span key={tag} className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-[#EFF6FF] border border-[#DBEAFE] text-[#0f2340] px-3 py-1.5 rounded-[2px]"><Check size={12} className="text-[#006CB7]" /> {tag}</span>
                ))}
              </div>
            </div>

            <div className="mt-4 grid md:grid-cols-2 gap-4">
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[2px] p-5">
                <div className="w-9 h-9 bg-white border border-[#E2E8F0] rounded-[2px] grid place-items-center"><Globe2 size={16} className="text-[#006CB7]" /></div>
                <div className="mt-3 text-[13px] font-bold text-[#07224A]">How we work</div>
                <ul className="mt-2 space-y-1.5 text-[12px] leading-5 text-[#475569]">
                  <li className="flex gap-2"><span className="text-[#006CB7]">1.</span> You share SKF no. / photo / sample</li>
                  <li className="flex gap-2"><span className="text-[#006CB7]">2.</span> We check 210-SKU live stock & quote</li>
                  <li className="flex gap-2"><span className="text-[#006CB7]">3.</span> Collect or courier — same day Dhaka</li>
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
            <span className="text-[11px] font-bold tracking-[0.18em] text-[#006CB7]">CONTACT & ENQUIRY • {quoteItems.length} ITEMS SELECTED</span>
          </div>
          <div className="mt-3 grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-[28px] font-extrabold tracking-[-0.02em] leading-none text-[#07224A]" style={{ fontFamily: 'Barlow, sans-serif' }}>GET A QUOTE WITHIN 2 HOURS</h2>
              <p className="text-[13px] leading-6 text-[#475569]">Share your SKF numbers or BOQ. For breakdowns, call — we prioritize a stopped machine over everything.</p>

              <div className="grid gap-3">
                {[
                  { icon: MapPin, title: "Store Address", lines: ["219-220 Nawabpur, Dhaka-1100", "Bangladesh — Opposite Nawabpur Tower"] },
                  { icon: Phone, title: "Phones", lines: ["+880 1715-078403 (Primary)", "+880 1335-116262 • +880 1816-416867 • +880 247114890 (Land)"] },
                  { icon: Mail, title: "Email", lines: ["helalent@gmail.com", "Reply within working hours"] },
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

              <div className="bg-[#07224A] rounded-[2px] p-4 text-white flex items-center justify-between">
                <div className="text-[12px] leading-5">
                  <div className="font-bold tracking-[0.05em]">WORKING HOURS</div>
                  <div className="text-white/70">Saturday — Thursday • 9:30 AM — 8:30 PM • Friday closed</div>
                </div>
                <Clock3 size={18} className="text-[#2d9bf0]" />
              </div>

              <div className="rounded-[2px] overflow-hidden border border-[#E2E8F0] bg-white">
                <div className="h-[220px] bg-[#E2E8F0] relative">
                  <iframe
                    title="Nawabpur Dhaka Map"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=90.407%2C23.715%2C90.42%2C23.723&layer=mapnik&marker=23.719%2C90.4135"
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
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
                    <div className="text-[12px] font-bold tracking-[0.12em]">SEND ENQUIRY — 210 BEARINGS</div>
                    <div className="text-[11px] text-white/70 truncate">We reply by phone / WhatsApp • {quoteItems.length} items in your list</div>
                  </div>
                  {quoteItems.length > 0 && <button onClick={() => setQuoteItems([])} className="shrink-0 text-[11px] font-bold tracking-[0.08em] bg-white/10 border border-white/20 px-3 py-1.5 rounded-[2px]">CLEAR</button>}
                </div>

                {quoteItems.length > 0 && (
                  <div className="mx-6 mt-4 bg-[#EFF6FF] border border-[#DBEAFE] rounded-[2px] p-3">
                    <div className="flex items-center justify-between">
                      <div className="text-[11px] font-bold tracking-[0.08em] text-[#006CB7]">SELECTED — {quoteItems.length} OF 210</div>
                      <button onClick={() => setShowEnquiry(true)} className="text-[11px] font-bold text-[#006CB7] flex items-center gap-1">VIEW LIST <Eye size={11} /></button>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5 max-h-[110px] overflow-auto pr-1">
                      {quoteItems.map(id => {
                        const p = BEARINGS.find(x => x.id === id)
                        return <span key={id} className="inline-flex items-center gap-1.5 bg-white border border-[#DBEAFE] px-2.5 py-1 rounded-full text-xs font-medium font-mono">{p?.sku} <button onClick={() => toggleQuote(id)} className="text-[#94A3B8] hover:text-red-600"><X size={12} /></button></span>
                      })}
                    </div>
                    <div className="mt-2 text-[11px] text-[#475569]">Total approx: <span className="font-bold text-[#07224A]">{fmt(quoteItems.reduce((s, id) => s + (BEARINGS.find(b => b.id === id)?.price || 0), 0))}</span> ex. VAT</div>
                  </div>
                )}

                <form onSubmit={e => {
                  e.preventDefault()
                  if (!form.name || !form.phone) { setToast("Please enter name & phone"); return }
                  setToast(`Enquiry sent for ${quoteItems.length || "your"} items — we will call you shortly!`)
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
                    <span className="text-[11px] font-bold tracking-[0.08em] text-[#334155]">BEARING NOS. / MESSAGE</span>
                    <textarea value={form.msg} onChange={e => setForm({ ...form, msg: e.target.value })} rows={4} placeholder="Example: Need 10 pcs SKF 6205-2RS1, 2 pcs 30207 J2/Q, SY 30 TF. Or we will attach quoteItems automatically." className="w-full border border-[#CBD5E1] rounded-[2px] px-3 py-3 text-[13px] outline-none focus:border-[#006CB7] focus:ring-2 focus:ring-[#006CB7]/15 resize-none" />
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
                  { t: "Landline", d: "+880 247114890", href: "tel:+880247114890" },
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
                  <div className="text-[10px] tracking-[0.14em] text-white/60 font-semibold">210 SKF BEARINGS • NAWABPUR DHAKA</div>
                </div>
              </div>
              <p className="mt-4 text-[12px] leading-6 text-white/70 max-w-[360px]">Nawabpur's SKF specialist since 1992 — 210 bearings on the shelf, genuine SKF boxes, honest trade pricing, same-day Dhaka delivery.</p>
              <div className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold bg-white/10 border border-white/15 px-3 py-2 rounded-[2px]">
                <MapPin size={12} className="text-[#2d9bf0]" /> 219-220 Nawabpur, Dhaka-1100
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="text-[11px] font-bold tracking-[0.12em] text-white/90">BEARING FAMILIES</div>
              <ul className="mt-3 space-y-2 text-[12px] text-white/70">
                <li><button onClick={() => { setActiveFamily("Deep Groove Ball"); scrollTo(productsRef) }} className="hover:text-white">Deep Groove Ball</button></li>
                <li><button onClick={() => { setActiveFamily("Tapered Roller"); scrollTo(productsRef) }} className="hover:text-white">Tapered Roller</button></li>
                <li><button onClick={() => { setActiveFamily("Spherical Roller"); scrollTo(productsRef) }} className="hover:text-white">Spherical Roller</button></li>
                <li><button onClick={() => { setActiveFamily("Cylindrical Roller"); scrollTo(productsRef) }} className="hover:text-white">Cylindrical Roller</button></li>
                <li><button onClick={() => { setActiveFamily("Housing Units"); scrollTo(productsRef) }} className="hover:text-white">Housing Units</button></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <div className="text-[11px] font-bold tracking-[0.12em] text-white/90">COMPANY</div>
              <ul className="mt-3 space-y-2 text-[12px] text-white/70">
                <li><button onClick={() => scrollTo(aboutRef)} className="hover:text-white">About Us</button></li>
                <li><button onClick={() => scrollTo(contactRef)} className="hover:text-white">Contact</button></li>
                <li><a href="https://www.google.com/maps/search/219+Nawabpur+Dhaka" target="_blank" rel="noreferrer" className="hover:text-white">Store Location</a></li>
                <li><span className="hover:text-white">Bulk Enquiry</span></li>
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
                <div className="mt-2 text-[11px] text-[#64748B]">helalent@gmail.com • Sat–Thu 9:30AM–8:30PM • 210 SKF SKUs</div>
              </div>
            </div>
          </div>

          <div className="pt-5 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-white/50">
            <div>© {new Date().getFullYear()} M/S Helal Enterprise — 219-220 Nawabpur, Dhaka. 210 SKF bearings catalog.</div>
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-emerald-400 rounded-full" /> Genuine SKF • Honest pricing • Since 1992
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

      {/* Quick View Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div onClick={() => setSelected(null)} className="absolute inset-0 bg-[#061E3C]/70 backdrop-blur-sm" />
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} className="relative bg-white w-full sm:max-w-[720px] max-h-[92vh] sm:max-h-[86vh] overflow-auto rounded-t-[8px] sm:rounded-[4px] border border-[#E2E8F0] shadow-2xl">
              <button onClick={() => setSelected(null)} className="absolute top-3 right-3 w-8 h-8 bg-white border border-[#E2E8F0] rounded-full grid place-items-center hover:bg-[#F8FAFC] z-10"><X size={14} /></button>
              <div className="grid sm:grid-cols-[320px_1fr] gap-0">
                <div className="h-[260px] sm:h-full sm:min-h-[380px] bg-[#F8FAFC] relative">
                  <img src={selected.img} alt={selected.sku} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 bg-white border border-[#E2E8F0] px-2.5 py-1 rounded-[2px] text-[11px] font-bold tracking-[0.08em]">{selected.family.toUpperCase()}</div>
                  <div className="absolute bottom-3 left-3 bg-[#07224A] text-white px-2.5 py-1 rounded-[2px] text-[11px] font-mono tracking-wide">{selected.series}</div>
                </div>
                <div className="p-5 sm:p-6">
                  <div className="text-[11px] font-bold tracking-[0.12em] text-[#006CB7] font-mono">{selected.sku}</div>
                  <h3 className="mt-1 text-[18px] font-extrabold leading-tight text-[#07224A]" style={{ fontFamily: 'Barlow, sans-serif' }}>{selected.name}</h3>
                  <p className="mt-2 text-[12px] leading-6 text-[#475569]">{selected.desc}</p>

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {[
                      { k: "Bore", v: `${selected.bore} mm` },
                      { k: "OD", v: `${selected.od} mm` },
                      { k: "Width", v: `${selected.width} mm` },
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
                    <div className={`border rounded-[2px] px-3 py-2.5 flex justify-between ${selected.stock === "In Stock" ? "bg-emerald-50 border-emerald-200" : "bg-amber-50 border-amber-200"}`}><span className="font-semibold">{selected.stock}</span><span className="w-2 h-2 rounded-full bg-emerald-500 mt-1" /></div>
                  </div>

                  <div className="mt-5 flex items-baseline gap-3">
                    <span className="text-[22px] font-extrabold text-[#07224A]" style={{ fontFamily: 'Barlow, sans-serif' }}>{fmt(selected.price)}</span>
                    {selected.oldPrice && <span className="text-sm line-through text-[#94A3B8]">{fmt(selected.oldPrice)}</span>}
                    <span className="text-[11px] text-[#94A3B8]">ex. VAT</span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button onClick={() => { toggleQuote(selected.id); setSelected(null); setShowEnquiry(true) }} className={`h-10 rounded-[2px] text-[11px] font-bold tracking-[0.08em] border ${quoteItems.includes(selected.id) ? "bg-emerald-600 text-white border-emerald-600" : "bg-[#006CB7] text-white border-[#006CB7]"}`}>
                      {quoteItems.includes(selected.id) ? "✓ IN LIST — VIEW" : "ADD TO ENQUIRY"}
                    </button>
                    <a href="tel:+8801715078403" className="h-10 grid place-items-center bg-white border border-[#E2E8F0] hover:border-[#07224A] rounded-[2px] text-[11px] font-bold tracking-[0.08em]">CALL FOR PRICE</a>
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-[11px] text-[#64748B]"><ShieldCheck size={12} className="text-emerald-600" /> SKF genuine box • Bill & warranty included</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enquiry Drawer */}
      <AnimatePresence>
        {showEnquiry && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex justify-end">
            <div onClick={() => setShowEnquiry(false)} className="absolute inset-0 bg-[#061E3C]/60 backdrop-blur-[2px]" />
            <motion.div initial={{ x: 360 }} animate={{ x: 0 }} exit={{ x: 360 }} transition={{ type: "spring", damping: 28, stiffness: 280 }} className="relative w-[92%] sm:w-[420px] bg-white h-full shadow-2xl flex flex-col border-l border-[#E2E8F0]">
              <div className="bg-[#07224A] text-white px-5 py-4 flex items-center justify-between">
                <div>
                  <div className="text-[12px] font-bold tracking-[0.12em] flex items-center gap-2"><ShoppingCart size={14} /> ENQUIRY LIST</div>
                  <div className="text-[11px] text-white/60">{quoteItems.length} of 210 bearings selected • Total {fmt(quoteItems.reduce((s, id) => s + (BEARINGS.find(b => b.id === id)?.price || 0), 0))}</div>
                </div>
                <button onClick={() => setShowEnquiry(false)} className="w-8 h-8 bg-white/10 border border-white/15 rounded-full grid place-items-center"><X size={14} /></button>
              </div>

              <div className="flex-1 overflow-auto p-4 space-y-3">
                {quoteItems.length === 0 ? (
                  <div className="py-16 text-center">
                    <ShoppingCart size={24} className="mx-auto text-[#CBD5E1]" />
                    <div className="mt-3 text-sm font-semibold text-[#334155]">Your enquiry list is empty</div>
                    <div className="text-xs text-[#64748B] mt-1">Add bearings from the 210 SKF catalog — then send in one click.</div>
                    <button onClick={() => { setShowEnquiry(false); scrollTo(productsRef) }} className="mt-4 h-9 px-5 bg-[#006CB7] text-white rounded-[2px] text-xs font-bold tracking-[0.08em]">BROWSE 210 BEARINGS</button>
                  </div>
                ) : (
                  quoteItems.map(id => {
                    const b = BEARINGS.find(x => x.id === id)!
                    return (
                      <div key={id} className="flex gap-3 bg-white border border-[#E2E8F0] rounded-[2px] p-3">
                        <img src={b.img} alt={b.sku} className="w-16 h-16 object-cover rounded-[2px] border border-[#E2E8F0] shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="text-[10px] font-mono font-bold tracking-[0.08em] text-[#006CB7]">{b.sku}</div>
                          <div className="text-[12px] font-bold leading-4 line-clamp-2 text-[#0f2340]">{b.name}</div>
                          <div className="text-[11px] font-mono text-[#64748B]">{b.bore}×{b.od}×{b.width} • {b.closure}</div>
                          <div className="text-[12px] font-extrabold text-[#07224A] mt-1">{fmt(b.price)}</div>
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
