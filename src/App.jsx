import { useState, useEffect, useRef } from "react";

// ── Palette ──────────────────────────────────────────────
const G_DARK  = "#1e3d2f";
const G_MID   = "#2a5240";
const G_LIGHT = "#5a9e7a";
const WHITE   = "#ffffff";
const OFFWHT  = "#f5f7f4";

// ── Data ─────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "Our Clothes", href: "#our-clothes" },
  { label: "About Us",    href: "#about-us"    },
  { label: "Contact Us",  href: "#contact"     },
];

const PRODUCTS = [
  { id:1, name:"Striped Linen Shorts — Pink & White",    category:"Shorts",   price:"KSh 2,800", description:"Light, breathable linen shorts with bold pink and white stripes. Perfect for a hot Mombasa day or a weekend out. Available in multiple sizes.", img:"https://images.unsplash.com/photo-1594938298603-c8148c4b4de5?w=700&q=85", colors:["Pink & White","Green & White","Brown & White"] },
  { id:2, name:"Linen Shirt — Classic White",            category:"Shirts",   price:"KSh 3,200", description:"A clean, well-cut white linen shirt that keeps you cool all day. Great for work, casual outings or the beach.",                                   img:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700&q=85", colors:["White","Cream","Light Blue"] },
  { id:3, name:"Cotton Striped Shorts — Green & White",  category:"Shorts",   price:"KSh 2,500", description:"Fresh green and white cotton shorts, light enough for the coast heat. Easy to wear, easy to love.",                                              img:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700&q=85", colors:["Green & White","Blue & White"] },
  { id:4, name:"Linen Trousers — Natural Beige",         category:"Trousers", price:"KSh 4,500", description:"Relaxed, straight-cut linen trousers in natural beige. Pairs well with anything and keeps you comfortable all day long.",                       img:"https://images.unsplash.com/photo-1509631179647-0177331693ae?w=700&q=85", colors:["Beige","White","Olive"] },
  { id:5, name:"Linen Dress — Stripe Collection",        category:"Dresses",  price:"KSh 4,200", description:"A flowy linen dress with the signature stripe pattern. Comfortable, stylish and ideal for the Kenyan coast weather.",                           img:"https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=700&q=85", colors:["Pink & White","Green & White","Navy & White"] },
  { id:6, name:"Cotton Polo — Clean & Simple",           category:"Shirts",   price:"KSh 2,900", description:"A well-fitted cotton polo shirt that works for any occasion. Soft on the skin, smart on the eye.",                                              img:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=85", colors:["White","Sage Green","Sky Blue"] },
];

const CATEGORIES = ["All","Shorts","Shirts","Trousers","Dresses"];

// ── Hooks ─────────────────────────────────────────────────
function useWindowWidth() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const fn = () => setW(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return w;
}

function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const fn = () => setY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return y;
}

function useFadeIn(threshold = 0.1) {
  const ref  = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function FadeSection({ children, delay = 0 }) {
  const [ref, visible] = useFadeIn();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(22px)",
      transition: `opacity 0.75s ease ${delay}ms, transform 0.75s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

// ── Lightbox ──────────────────────────────────────────────
function Lightbox({ product, onClose }) {
  const w = useWindowWidth();
  const isMobile = w < 640;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const fn = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", fn);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", fn); };
  }, [onClose]);

  return (
    <div onClick={onClose} style={{
      position:"fixed", inset:0, zIndex:2000,
      background:"rgba(20,40,30,0.9)",
      display:"flex", alignItems:"center", justifyContent:"center",
      padding: isMobile ? "0" : "20px",
      backdropFilter:"blur(6px)",
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: WHITE,
        width: "100%",
        maxWidth: isMobile ? "100%" : "820px",
        maxHeight: isMobile ? "100dvh" : "90vh",
        overflowY: "auto",
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        position: "relative",
        boxShadow: "0 24px 80px rgba(0,0,0,0.4)",
      }}>
        {/* Image */}
        <div style={{ flex: isMobile ? "0 0 280px" : "0 0 46%", minHeight: isMobile ? "260px" : "auto" }}>
          <img src={product.img} alt={product.name} style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }} />
        </div>

        {/* Info */}
        <div style={{ flex: 1, padding: isMobile ? "28px 24px 36px" : "44px 40px", overflowY:"auto" }}>
          <span style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", fontWeight:400, letterSpacing:"0.25em", textTransform:"uppercase", color:G_LIGHT, marginBottom:"10px", display:"block" }}>
            {product.category}
          </span>
          <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize: isMobile ? "24px" : "28px", fontWeight:400, lineHeight:1.25, color:G_DARK, marginBottom:"12px" }}>
            {product.name}
          </h2>
          <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:500, fontSize:"20px", color:G_DARK, marginBottom:"16px" }}>
            {product.price}
          </p>
          <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"14px", lineHeight:1.8, color:"#4a6458", marginBottom:"24px" }}>
            {product.description}
          </p>
          <div style={{ marginBottom:"28px" }}>
            <p style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", fontWeight:500, letterSpacing:"0.15em", textTransform:"uppercase", color:G_DARK, marginBottom:"10px" }}>
              Available Colours
            </p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:"8px" }}>
              {product.colors.map(c => (
                <span key={c} style={{ fontFamily:"'Jost',sans-serif", fontSize:"12px", fontWeight:300, padding:"6px 12px", border:`1px solid ${G_LIGHT}`, color:G_DARK }}>{c}</span>
              ))}
            </div>
          </div>
          <a href="#contact" onClick={onClose} style={{
            fontFamily:"'Jost',sans-serif", fontSize:"11px", fontWeight:400,
            letterSpacing:"0.18em", textTransform:"uppercase",
            background:G_DARK, color:WHITE, padding:"15px 28px",
            textDecoration:"none", display:"block", textAlign:"center",
          }}>
            Ask About This Item
          </a>
          <p style={{ fontFamily:"'Jost',sans-serif", fontSize:"11px", fontWeight:300, color:"#7a9e8a", marginTop:"10px", textAlign:"center" }}>
            We deliver anywhere in Kenya
          </p>
        </div>

        {/* Close */}
        <button onClick={onClose} style={{
          position:"absolute", top:"12px", right:"12px",
          background:G_DARK, border:"none", color:WHITE,
          width:"36px", height:"36px", cursor:"pointer",
          fontSize:"20px", display:"flex", alignItems:"center", justifyContent:"center",
          lineHeight:1, zIndex:10,
        }}>×</button>
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────
export default function App() {
  const scrollY   = useScrollY();
  const w         = useWindowWidth();
  const isMobile  = w < 768;
  const isTablet  = w < 1024;

  const [heroLoaded,      setHeroLoaded]      = useState(false);
  const [menuOpen,        setMenuOpen]        = useState(false);
  const [activeCategory,  setActiveCategory]  = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [form,            setForm]            = useState({ name:"", phone:"", email:"", message:"" });
  const [formStatus,      setFormStatus]      = useState(null);

  useEffect(() => { const t = setTimeout(() => setHeroLoaded(true), 100); return () => clearTimeout(t); }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => { if (!isMobile && menuOpen) setMenuOpen(false); }, [isMobile]);

  // Body scroll lock when menu open
  useEffect(() => { document.body.style.overflow = menuOpen ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [menuOpen]);

  const navScrolled = scrollY > 60;

  const handleFormChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const handleFormSubmit = () => {
    if (!form.name || !form.message) return;
    setFormStatus("sending");
    setTimeout(() => { setFormStatus("sent"); setForm({ name:"", phone:"", email:"", message:"" }); }, 1400);
  };

  const filteredProducts = activeCategory === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory);

  // Responsive grid columns
  const prodCols  = isMobile ? "1fr 1fr" : isTablet ? "repeat(2, 1fr)" : "repeat(3, 1fr)";
  const stepCols  = isMobile ? "1fr" : "repeat(3, 1fr)";
  const aboutCols = isMobile ? "1fr" : "1fr 1fr";
  const contactCols = isMobile ? "1fr" : "1fr 1fr";
  const footerCols  = isMobile ? "1fr 1fr" : "2fr 1fr 1fr";

  const sectionPad = isMobile ? "72px 20px" : isTablet ? "90px 36px" : "110px 60px";
  const heroFontSize = isMobile ? "48px" : isTablet ? "68px" : "88px";

  return (
    <div style={{ fontFamily:"'Cormorant Garamond',Georgia,serif", background:OFFWHT, color:G_DARK, overflowX:"hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        html { scroll-behavior:smooth; }
        ::selection { background:#2a5240; color:#fff; }
        ::-webkit-scrollbar { width:4px; }
        ::-webkit-scrollbar-track { background:#f5f7f4; }
        ::-webkit-scrollbar-thumb { background:#2a5240; border-radius:2px; }

        .nav-link {
          font-family:'Jost',sans-serif; font-weight:300;
          font-size:11px; letter-spacing:0.18em; text-transform:uppercase;
          color:inherit; text-decoration:none;
          position:relative; padding-bottom:2px;
        }
        .nav-link::after {
          content:''; position:absolute; bottom:0; left:0;
          width:0; height:1px; background:currentColor;
          transition:width 0.3s ease;
        }
        .nav-link:hover::after { width:100%; }

        .overline {
          font-family:'Jost',sans-serif; font-size:10px; font-weight:400;
          letter-spacing:0.28em; text-transform:uppercase; color:#5a9e7a;
        }
        .overline-light {
          font-family:'Jost',sans-serif; font-size:10px; font-weight:400;
          letter-spacing:0.28em; text-transform:uppercase; color:rgba(255,255,255,0.5);
        }

        .btn-dark {
          font-family:'Jost',sans-serif; font-size:11px; font-weight:400;
          letter-spacing:0.18em; text-transform:uppercase;
          background:#1e3d2f; color:#fff; border:none;
          padding:15px 32px; cursor:pointer;
          transition:background 0.3s ease;
          text-decoration:none; display:inline-block;
        }
        .btn-dark:hover { background:#2a5240; }

        .btn-outline-light {
          font-family:'Jost',sans-serif; font-size:11px; font-weight:400;
          letter-spacing:0.18em; text-transform:uppercase;
          background:transparent; color:#fff;
          border:1px solid rgba(255,255,255,0.5);
          padding:13px 28px; cursor:pointer;
          transition:all 0.3s ease; text-decoration:none; display:inline-block;
        }
        .btn-outline-light:hover { background:rgba(255,255,255,0.1); border-color:#fff; }

        .cat-btn {
          font-family:'Jost',sans-serif; font-size:11px; font-weight:300;
          letter-spacing:0.12em; text-transform:uppercase;
          background:none; border:1px solid rgba(30,61,47,0.25);
          padding:9px 18px; cursor:pointer; color:#4a6458;
          transition:all 0.22s ease; white-space:nowrap;
        }
        .cat-btn:hover { border-color:#1e3d2f; color:#1e3d2f; }
        .cat-btn.active { background:#1e3d2f; color:#fff; border-color:#1e3d2f; }

        .product-card {
          cursor:pointer; background:#fff;
          transition:transform 0.3s ease, box-shadow 0.3s ease;
          overflow:hidden;
        }
        .product-card:hover { transform:translateY(-3px); box-shadow:0 12px 36px rgba(30,61,47,0.1); }
        .product-card img { width:100%; aspect-ratio:3/4; object-fit:cover; display:block; transition:transform 0.6s ease; }
        .product-card:hover img { transform:scale(1.04); }

        .form-input {
          width:100%; font-family:'Jost',sans-serif; font-size:14px;
          font-weight:300; background:#fff; border:1px solid rgba(30,61,47,0.2);
          padding:13px 16px; color:#1e3d2f; outline:none;
          transition:border-color 0.3s ease;
          -webkit-appearance:none; border-radius:0;
        }
        .form-input:focus { border-color:#5a9e7a; }
        .form-input::placeholder { color:rgba(30,61,47,0.35); }

        .ticker {
          display:flex; gap:72px;
          animation:ticker 28s linear infinite; white-space:nowrap;
        }
        @keyframes ticker {
          from { transform:translateX(0); }
          to   { transform:translateX(-50%); }
        }

        .divider-g { width:40px; height:1px; background:#5a9e7a; display:inline-block; vertical-align:middle; }

        /* Mobile menu overlay */
        .mobile-menu {
          position:fixed; inset:0; z-index:500;
          background:#1e3d2f;
          display:flex; flex-direction:column;
          justify-content:center; align-items:center; gap:40px;
          transition:opacity 0.35s ease, transform 0.35s ease;
        }
        .mobile-menu.open  { opacity:1; transform:translateY(0); pointer-events:all; }
        .mobile-menu.closed { opacity:0; transform:translateY(-16px); pointer-events:none; }

        .mobile-nav-link {
          font-family:'Jost',sans-serif; font-weight:300; font-size:22px;
          letter-spacing:0.2em; text-transform:uppercase;
          color:#fff; text-decoration:none;
          position:relative; padding-bottom:4px;
        }
        .mobile-nav-link::after {
          content:''; position:absolute; bottom:0; left:50%;
          width:0; height:1px; background:#5a9e7a;
          transform:translateX(-50%);
          transition:width 0.3s ease;
        }
        .mobile-nav-link:hover::after { width:100%; }

        /* Hamburger */
        .hamburger { background:none; border:none; cursor:pointer; padding:4px; display:flex; flex-direction:column; gap:5px; }
        .hamburger span {
          display:block; width:24px; height:1.5px;
          background:currentColor; transition:all 0.3s ease;
          transform-origin:center;
        }
        .hamburger.open span:nth-child(1) { transform:translateY(6.5px) rotate(45deg); }
        .hamburger.open span:nth-child(2) { opacity:0; transform:scaleX(0); }
        .hamburger.open span:nth-child(3) { transform:translateY(-6.5px) rotate(-45deg); }

        /* Touch-friendly tap areas */
        @media (max-width:768px) {
          .cat-btn { padding:10px 14px; font-size:10px; }
        }
      `}</style>

      {/* ── LIGHTBOX ── */}
      {selectedProduct && <Lightbox product={selectedProduct} onClose={() => setSelectedProduct(null)} />}

      {/* ── MOBILE MENU OVERLAY ── */}
      <div className={`mobile-menu ${menuOpen ? "open" : "closed"}`}>
        <div style={{ position:"absolute", top:"20px", left:"50%", transform:"translateX(-50%)", textAlign:"center" }}>
          <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"18px", fontWeight:400, letterSpacing:"0.08em", color:WHITE }}>Linen & Cotton</div>
          <div style={{ fontFamily:"'Jost',sans-serif", fontSize:"8px", letterSpacing:"0.35em", textTransform:"uppercase", color:G_LIGHT, marginTop:"3px" }}>Apparel · Mombasa</div>
        </div>
        {NAV_LINKS.map(l => (
          <a key={l.label} href={l.href} className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href="tel:0731644105" style={{ fontFamily:"'Jost',sans-serif", fontSize:"14px", fontWeight:300, letterSpacing:"0.1em", color:"rgba(255,255,255,0.6)", textDecoration:"none", marginTop:"8px" }}>
          📞 0731 644 105
        </a>
      </div>

      {/* ── NAVBAR ── */}
      <nav style={{
        position:"fixed", top:0, left:0, right:0, zIndex:600,
        padding: isMobile ? "16px 20px" : "20px 48px",
        display:"flex", alignItems:"center", justifyContent:"space-between",
        background: navScrolled || menuOpen ? "rgba(245,247,244,0.97)" : "transparent",
        backdropFilter: navScrolled || menuOpen ? "blur(14px)" : "none",
        borderBottom: navScrolled && !menuOpen ? "1px solid rgba(90,158,122,0.18)" : "none",
        transition:"all 0.4s ease",
      }}>
        {/* Logo */}
        <a href="#" style={{ textDecoration:"none" }}>
          <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize: isMobile ? "18px" : "20px", fontWeight:400, letterSpacing:"0.08em", color: (navScrolled || menuOpen) ? G_DARK : WHITE, lineHeight:1 }}>
            Linen & Cotton
          </div>
          <div style={{ fontFamily:"'Jost',sans-serif", fontSize:"8px", fontWeight:400, letterSpacing:"0.32em", textTransform:"uppercase", color: (navScrolled || menuOpen) ? G_LIGHT : "rgba(255,255,255,0.55)", marginTop:"3px" }}>
            Apparel · Mombasa
          </div>
        </a>

        {/* Desktop links */}
        {!isMobile && (
          <div style={{ display:"flex", gap:"36px", color: navScrolled ? G_DARK : WHITE }}>
            {NAV_LINKS.map(l => <a key={l.label} href={l.href} className="nav-link">{l.label}</a>)}
          </div>
        )}

        {/* Right side */}
        {!isMobile ? (
          <a href="tel:0731644105" style={{ fontFamily:"'Jost',sans-serif", fontSize:"11px", fontWeight:300, letterSpacing:"0.12em", color: navScrolled ? G_DARK : WHITE, textDecoration:"none" }}>
            📞 0731 644 105
          </a>
        ) : (
          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(o => !o)}
            style={{ color: (navScrolled || menuOpen) ? G_DARK : WHITE }}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span /><span /><span />
          </button>
        )}
      </nav>

      {/* ── HERO ── */}
      <section style={{ position:"relative", height:"100svh", minHeight:"580px", overflow:"hidden" }}>
        <div style={{
          position:"absolute", inset:0,
          background:"url('https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1800&q=85') center/cover",
          transform:`translateY(${scrollY * 0.25}px)`,
        }} />
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(155deg, rgba(30,61,47,0.82) 0%, rgba(30,61,47,0.46) 55%, rgba(30,61,47,0.15) 100%)" }} />

        {/* Corner marks — hidden on very small screens */}
        {!isMobile && <>
          <div style={{ position:"absolute", top:"88px", left:"48px", width:"48px", height:"48px", borderTop:`1px solid ${G_LIGHT}`, borderLeft:`1px solid ${G_LIGHT}`, opacity:0.5 }} />
          <div style={{ position:"absolute", bottom:"48px", right:"48px", width:"48px", height:"48px", borderBottom:`1px solid ${G_LIGHT}`, borderRight:`1px solid ${G_LIGHT}`, opacity:0.5 }} />
        </>}

        <div style={{
          position:"absolute", inset:0,
          display:"flex", flexDirection:"column", justifyContent:"center",
          padding: isMobile ? "0 20px" : isTablet ? "0 36px 0 48px" : "0 48px 0 60px",
          maxWidth: isMobile ? "100%" : "780px",
        }}>
          <div className="overline-light" style={{
            marginBottom:"18px",
            opacity:heroLoaded?1:0, transform:heroLoaded?"none":"translateY(14px)",
            transition:"all 0.9s ease 0.2s",
          }}>
            Based in Mombasa · Delivering Across Kenya
          </div>

          <h1 style={{
            fontSize: heroFontSize, fontWeight:300, lineHeight:0.95,
            color:WHITE, letterSpacing:"-0.01em", fontStyle:"italic",
            opacity:heroLoaded?1:0, transform:heroLoaded?"none":"translateY(24px)",
            transition:"all 1.1s ease 0.4s",
          }}>
            Feel Good,<br />Look Great.
          </h1>

          <p style={{
            fontFamily:"'Jost',sans-serif", fontWeight:200, fontSize: isMobile ? "14px" : "15px",
            color:"rgba(255,255,255,0.76)", lineHeight:1.85,
            marginTop: isMobile ? "18px" : "24px",
            maxWidth: isMobile ? "100%" : "400px",
            opacity:heroLoaded?1:0, transform:heroLoaded?"none":"translateY(14px)",
            transition:"all 0.9s ease 0.7s",
          }}>
            Handpicked linen and cotton clothes made for Kenya's climate. Light, comfortable and good looking — for every occasion.
          </p>

          <div style={{
            marginTop: isMobile ? "32px" : "40px",
            display:"flex", gap:"12px", flexWrap:"wrap",
            opacity:heroLoaded?1:0, transform:heroLoaded?"none":"translateY(14px)",
            transition:"all 0.9s ease 1s",
          }}>
            <a href="#our-clothes" className="btn-dark" style={{ background:WHITE, color:G_DARK }}>View Our Clothes</a>
            <a href="#contact" className="btn-outline-light">Get in Touch</a>
          </div>
        </div>

        {/* Scroll cue — desktop only */}
        {!isMobile && (
          <div style={{ position:"absolute", bottom:"40px", left:"50%", transform:"translateX(-50%)", display:"flex", flexDirection:"column", alignItems:"center", gap:"8px", opacity:heroLoaded?0.44:0, transition:"opacity 1s ease 1.6s" }}>
            <div style={{ fontFamily:"'Jost',sans-serif", fontSize:"9px", letterSpacing:"0.28em", textTransform:"uppercase", color:WHITE }}>Scroll</div>
            <div style={{ width:"1px", height:"40px", background:"rgba(255,255,255,0.4)" }} />
          </div>
        )}
      </section>

      {/* ── TICKER ── */}
      <div style={{ background:G_DARK, padding:"13px 0", overflow:"hidden" }}>
        <div style={{ display:"flex", overflow:"hidden" }}>
          <div className="ticker">
            {Array(8).fill(null).map((_,i) => (
              <span key={i} style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", fontWeight:300, letterSpacing:"0.26em", textTransform:"uppercase", color:"rgba(255,255,255,0.38)" }}>
                Linen & Cotton Apparel &nbsp;·&nbsp; Mombasa, Kenya &nbsp;·&nbsp; Delivery Countrywide &nbsp;·&nbsp; @linen_cotton.apparel
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── WHY LINEN ── */}
      <FadeSection>
        <section style={{ padding: sectionPad, maxWidth:"1100px", margin:"0 auto" }}>
          <div style={{ display:"flex", alignItems: isMobile ? "flex-start" : "center", gap: isMobile ? "24px" : "64px" }}>
            {!isMobile && <div style={{ flex:"0 0 1px", width:"1px", height:"160px", background:G_LIGHT, flexShrink:0 }} />}
            <div>
              {isMobile && <div style={{ width:"36px", height:"2px", background:G_LIGHT, marginBottom:"16px" }} />}
              <p className="overline" style={{ marginBottom:"16px" }}>Why Linen & Cotton?</p>
              <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize: isMobile ? "34px" : "42px", fontWeight:300, fontStyle:"italic", lineHeight:1.15, color:G_DARK, marginBottom:"20px" }}>
                Clothes made for Kenya's weather — and your lifestyle.
              </h2>
              <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"14px", lineHeight:1.85, color:"#4a6458" }}>
                Linen and cotton are natural fabrics that breathe. They keep you cool when it's hot, they look sharp, and they feel great on your skin. We hand-select every piece to make sure you're getting quality clothes at fair prices — whether you're in Mombasa, Nairobi, Kisumu or anywhere in between.
              </p>
              <div style={{ marginTop:"32px", display:"flex", gap: isMobile ? "28px" : "44px", flexWrap:"wrap" }}>
                {[["100%","Natural fabric"],["Countrywide","Delivery"],["Fair","Prices"]].map(([n,l]) => (
                  <div key={l} style={{ borderLeft:`2px solid ${G_LIGHT}`, paddingLeft:"14px" }}>
                    <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize: isMobile ? "26px" : "30px", fontWeight:300, color:G_DARK }}>{n}</div>
                    <div style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", fontWeight:300, letterSpacing:"0.14em", textTransform:"uppercase", color:G_LIGHT, marginTop:"3px" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </FadeSection>

      {/* ── PRODUCTS ── */}
      <section id="our-clothes" style={{ padding: isMobile ? "64px 16px 80px" : isTablet ? "80px 32px 100px" : "80px 48px 110px", background:WHITE }}>
        <div style={{ maxWidth:"1320px", margin:"0 auto" }}>
          <FadeSection>
            <div style={{ textAlign:"center", marginBottom:"40px" }}>
              <p className="overline" style={{ marginBottom:"12px" }}>What We Have</p>
              <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize: isMobile ? "38px" : "44px", fontWeight:300, fontStyle:"italic", color:G_DARK, marginBottom:"10px" }}>
                Our Clothes
              </h2>
              <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"14px", color:"#4a6458", maxWidth:"440px", margin:"0 auto 28px" }}>
                Tap any item to see more details. Like something? Send us a message and we'll sort you out.
              </p>
              {/* Category filter — horizontal scroll on mobile */}
              <div style={{ display:"flex", gap:"8px", justifyContent: isMobile ? "flex-start" : "center", overflowX:"auto", paddingBottom:"4px", WebkitOverflowScrolling:"touch" }}>
                {CATEGORIES.map(cat => (
                  <button key={cat} className={`cat-btn${activeCategory===cat?" active":""}`} onClick={() => setActiveCategory(cat)}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </FadeSection>

          <div style={{ display:"grid", gridTemplateColumns: prodCols, gap: isMobile ? "16px" : "22px" }}>
            {filteredProducts.map((p, i) => (
              <FadeSection key={p.id} delay={i * 70}>
                <div className="product-card" onClick={() => setSelectedProduct(p)}>
                  <div style={{ overflow:"hidden", position:"relative" }}>
                    <img src={p.img} alt={p.name} />
                    {/* "Tap to view" badge on mobile */}
                    {isMobile && (
                      <div style={{ position:"absolute", bottom:"10px", right:"10px", background:"rgba(30,61,47,0.8)", color:WHITE, fontFamily:"'Jost',sans-serif", fontSize:"9px", letterSpacing:"0.15em", textTransform:"uppercase", padding:"6px 10px" }}>
                        Tap to view
                      </div>
                    )}
                  </div>
                  <div style={{ padding: isMobile ? "14px 14px 18px" : "18px 18px 22px" }}>
                    <span style={{ fontFamily:"'Jost',sans-serif", fontSize:"9px", fontWeight:400, letterSpacing:"0.2em", textTransform:"uppercase", color:G_LIGHT, display:"block", marginBottom:"5px" }}>
                      {p.category}
                    </span>
                    <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize: isMobile ? "16px" : "19px", fontWeight:400, lineHeight:1.3, color:G_DARK, marginBottom:"6px" }}>
                      {p.name}
                    </h3>
                    <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:500, fontSize: isMobile ? "14px" : "15px", color:G_DARK }}>
                      {p.price}
                    </p>
                  </div>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW TO ORDER ── */}
      <section style={{ background:G_DARK, padding: sectionPad }}>
        <div style={{ maxWidth:"960px", margin:"0 auto" }}>
          <FadeSection>
            <div style={{ textAlign:"center", marginBottom: isMobile ? "44px" : "56px" }}>
              <p className="overline-light" style={{ marginBottom:"12px" }}>Simple Process</p>
              <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize: isMobile ? "34px" : "40px", fontWeight:300, fontStyle:"italic", color:WHITE, marginBottom:"10px" }}>
                How to Get Your Order
              </h2>
              <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"14px", color:"rgba(255,255,255,0.52)", maxWidth:"380px", margin:"0 auto" }}>
                It's easy. No complicated checkout needed.
              </p>
            </div>

            <div style={{ display:"grid", gridTemplateColumns: stepCols, gap: isMobile ? "36px" : "40px" }}>
              {[
                ["01","Browse & Pick","Look through our clothes and find what you like. Tap any item to see all the details and available colours."],
                ["02","Send Us a Message","Fill in the contact form below, or WhatsApp us directly. Tell us what you want, your size and location."],
                ["03","We Deliver to You","We'll confirm your order and arrange delivery anywhere in Kenya. Fast and reliable."],
              ].map(([num,title,desc]) => (
                <div key={num} style={{ textAlign: isMobile ? "left" : "center", display:"flex", flexDirection: isMobile ? "row" : "column", alignItems: isMobile ? "flex-start" : "center", gap: isMobile ? "18px" : "0" }}>
                  <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize: isMobile ? "44px" : "50px", fontWeight:300, color:G_LIGHT, lineHeight:1, flexShrink:0, marginBottom: isMobile ? "0" : "14px" }}>{num}</div>
                  <div>
                    <h3 style={{ fontFamily:"'Jost',sans-serif", fontSize:"12px", fontWeight:500, letterSpacing:"0.15em", textTransform:"uppercase", color:WHITE, marginBottom:"10px" }}>{title}</h3>
                    <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:200, fontSize:"13px", lineHeight:1.8, color:"rgba(255,255,255,0.52)" }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── ABOUT US ── */}
      <section id="about-us" style={{ background:OFFWHT, padding: sectionPad }}>
        <div style={{ maxWidth:"1100px", margin:"0 auto" }}>
          <FadeSection>
            <div style={{ display:"grid", gridTemplateColumns: aboutCols, gap: isMobile ? "36px" : "72px", alignItems:"center" }}>
              <div style={{ position:"relative" }}>
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                  alt="About Us"
                  style={{ width:"100%", aspectRatio:"4/5", objectFit:"cover", display:"block" }}
                />
                <div style={{ position:"absolute", bottom: isMobile ? "-14px" : "-18px", right: isMobile ? "-10px" : "-18px", background:G_LIGHT, padding: isMobile ? "18px 20px" : "22px 28px" }}>
                  <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize: isMobile ? "28px" : "36px", fontWeight:300, color:WHITE, lineHeight:1 }}>KE</div>
                  <div style={{ fontFamily:"'Jost',sans-serif", fontSize:"8px", fontWeight:400, letterSpacing:"0.18em", textTransform:"uppercase", color:"rgba(255,255,255,0.8)", marginTop:"4px" }}>Made for Kenya</div>
                </div>
              </div>

              <div style={{ paddingTop: isMobile ? "18px" : "0" }}>
                <p className="overline" style={{ marginBottom:"16px" }}>About Us</p>
                <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize: isMobile ? "34px" : "42px", fontWeight:300, fontStyle:"italic", lineHeight:1.15, color:G_DARK, marginBottom:"20px" }}>
                  We're a small brand from Mombasa with a big love for good clothes.
                </h2>
                <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"14px", lineHeight:1.9, color:"#4a6458", marginBottom:"16px" }}>
                  Linen & Cotton Apparel was started because we believed good quality, breathable clothing shouldn't be hard to find in Kenya. We source linen and cotton fabrics carefully and make sure every piece we sell is something we'd happily wear ourselves.
                </p>
                <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"14px", lineHeight:1.9, color:"#4a6458", marginBottom:"28px" }}>
                  We're based in Mombasa but we deliver all over Kenya — Nairobi, Kisumu, Nakuru, Eldoret, and everywhere in between.
                </p>
                <div style={{ display:"flex", alignItems:"center", gap:"14px" }}>
                  <span className="divider-g" />
                  <a href="https://instagram.com/linen_cotton.apparel" target="_blank" rel="noreferrer" style={{ fontFamily:"'Jost',sans-serif", fontSize:"11px", fontWeight:300, letterSpacing:"0.14em", color:G_LIGHT, textDecoration:"none" }}>
                    @linen_cotton.apparel
                  </a>
                </div>
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ background:WHITE, padding: sectionPad }}>
        <div style={{ maxWidth:"900px", margin:"0 auto" }}>
          <FadeSection>
            <div style={{ textAlign:"center", marginBottom: isMobile ? "44px" : "56px" }}>
              <p className="overline" style={{ marginBottom:"12px" }}>Get in Touch</p>
              <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize: isMobile ? "36px" : "44px", fontWeight:300, fontStyle:"italic", color:G_DARK, marginBottom:"12px" }}>
                Want to place an order?
              </h2>
              <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"14px", lineHeight:1.8, color:"#4a6458", maxWidth:"460px", margin:"0 auto" }}>
                Send us a message and we'll get back to you quickly. Tell us what you're looking for, your size, and where you need it delivered.
              </p>
            </div>

            <div style={{ display:"grid", gridTemplateColumns: contactCols, gap: isMobile ? "40px" : "60px", alignItems:"start" }}>
              {/* Form */}
              <div>
                {formStatus === "sent" ? (
                  <div style={{ padding:"40px 24px", textAlign:"center", border:`1px solid ${G_LIGHT}`, background:"#f0f9f4" }}>
                    <div style={{ fontSize:"36px", marginBottom:"14px" }}>✓</div>
                    <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"26px", fontWeight:400, color:G_DARK, marginBottom:"10px" }}>Message Sent!</h3>
                    <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"14px", color:"#4a6458", lineHeight:1.7, marginBottom:"22px" }}>
                      Thanks for reaching out. We'll get back to you as soon as possible.
                    </p>
                    <button onClick={() => setFormStatus(null)} style={{ fontFamily:"'Jost',sans-serif", fontSize:"11px", letterSpacing:"0.15em", textTransform:"uppercase", background:"none", border:`1px solid ${G_LIGHT}`, color:G_DARK, padding:"12px 24px", cursor:"pointer" }}>
                      Send Another
                    </button>
                  </div>
                ) : (
                  <div style={{ display:"flex", flexDirection:"column", gap:"16px" }}>
                    {[
                      { name:"name",    label:"Your Name *",    type:"text",  placeholder:"e.g. John Kamau"         },
                      { name:"phone",   label:"Phone Number",   type:"tel",   placeholder:"e.g. 0712 345 678"       },
                      { name:"email",   label:"Email Address",  type:"email", placeholder:"yourname@email.com"      },
                    ].map(f => (
                      <div key={f.name}>
                        <label style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", fontWeight:400, letterSpacing:"0.18em", textTransform:"uppercase", color:G_DARK, display:"block", marginBottom:"7px" }}>
                          {f.label}
                        </label>
                        <input name={f.name} value={form[f.name]} onChange={handleFormChange} className="form-input" type={f.type} placeholder={f.placeholder} />
                      </div>
                    ))}
                    <div>
                      <label style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", fontWeight:400, letterSpacing:"0.18em", textTransform:"uppercase", color:G_DARK, display:"block", marginBottom:"7px" }}>
                        Your Message *
                      </label>
                      <textarea name="message" value={form.message} onChange={handleFormChange} className="form-input" rows={5} placeholder="Tell us what you'd like — item name, colour, size, and your delivery location." style={{ resize:"vertical" }} />
                    </div>
                    <button onClick={handleFormSubmit} disabled={formStatus==="sending"} className="btn-dark" style={{ alignSelf:"flex-start", opacity:formStatus==="sending"?0.6:1, width: isMobile ? "100%" : "auto", textAlign:"center" }}>
                      {formStatus==="sending" ? "Sending..." : "Send Message"}
                    </button>
                  </div>
                )}
              </div>

              {/* Contact Info */}
              <div style={{ paddingTop:"4px" }}>
                <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"26px", fontWeight:400, fontStyle:"italic", color:G_DARK, marginBottom:"28px" }}>
                  Other ways to reach us
                </h3>
                {[
                  { icon:"📞", label:"Call or WhatsApp", value:"0731 644 105",         sub:"Available Mon–Sat, 8am–7pm", href:"tel:0731644105" },
                  { icon:"📸", label:"Instagram",        value:"@linen_cotton.apparel", sub:"DM us anytime",              href:"https://instagram.com/linen_cotton.apparel" },
                  { icon:"📍", label:"Location",         value:"Mombasa, Kenya",        sub:"We deliver countrywide",      href:null },
                ].map(({ icon, label, value, sub, href }) => (
                  <div key={label} style={{ display:"flex", gap:"16px", marginBottom:"26px", alignItems:"flex-start" }}>
                    <div style={{ width:"42px", height:"42px", background:OFFWHT, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, fontSize:"18px", border:`1px solid rgba(90,158,122,0.2)` }}>
                      {icon}
                    </div>
                    <div>
                      <div style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", fontWeight:400, letterSpacing:"0.16em", textTransform:"uppercase", color:G_LIGHT, marginBottom:"3px" }}>{label}</div>
                      {href
                        ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" style={{ fontFamily:"'Jost',sans-serif", fontSize:"15px", fontWeight:400, color:G_DARK, textDecoration:"none", display:"block", marginBottom:"2px" }}>{value}</a>
                        : <div style={{ fontFamily:"'Jost',sans-serif", fontSize:"15px", fontWeight:400, color:G_DARK, marginBottom:"2px" }}>{value}</div>
                      }
                      <div style={{ fontFamily:"'Jost',sans-serif", fontSize:"12px", fontWeight:300, color:"#7a9e8a" }}>{sub}</div>
                    </div>
                  </div>
                ))}
                <div style={{ background:OFFWHT, padding:"18px 20px", borderLeft:`3px solid ${G_LIGHT}`, marginTop:"8px" }}>
                  <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"13px", lineHeight:1.8, color:"#4a6458" }}>
                    💚 We deliver to <strong style={{ color:G_DARK }}>Nairobi, Mombasa, Kisumu, Nakuru, Eldoret, Thika</strong> and everywhere else in Kenya.
                  </p>
                </div>
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background:"#111f18", padding: isMobile ? "48px 20px 28px" : "60px 60px 32px" }}>
        <div style={{ display:"grid", gridTemplateColumns: footerCols, gap: isMobile ? "32px" : "48px", maxWidth:"1100px", margin:"0 auto", paddingBottom: isMobile ? "36px" : "48px", borderBottom:"1px solid rgba(90,158,122,0.1)" }}>
          <div style={{ gridColumn: isMobile ? "1/-1" : "auto" }}>
            <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"20px", fontWeight:400, letterSpacing:"0.08em", color:WHITE, marginBottom:"3px" }}>Linen & Cotton</div>
            <div style={{ fontFamily:"'Jost',sans-serif", fontSize:"8px", letterSpacing:"0.32em", textTransform:"uppercase", color:G_LIGHT, marginBottom:"18px" }}>Apparel · Mombasa</div>
            <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:200, fontSize:"13px", lineHeight:1.85, color:"rgba(255,255,255,0.42)", maxWidth:"260px" }}>
              Good quality linen and cotton clothes, made for Kenya's weather. Based in Mombasa, delivering countrywide.
            </p>
            <div style={{ marginTop:"20px", display:"flex", gap:"18px" }}>
              {[
                { label:"Instagram", href:"https://instagram.com/linen_cotton.apparel" },
                { label:"WhatsApp",  href:"https://wa.me/254731644105" },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", letterSpacing:"0.14em", textTransform:"uppercase", color:"rgba(255,255,255,0.3)", textDecoration:"none", transition:"color 0.3s ease" }}
                  onMouseEnter={e => e.target.style.color=G_LIGHT}
                  onMouseLeave={e => e.target.style.color="rgba(255,255,255,0.3)"}
                >{s.label}</a>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", fontWeight:400, letterSpacing:"0.2em", textTransform:"uppercase", color:WHITE, marginBottom:"18px" }}>Quick Links</div>
            <ul style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:"12px" }}>
              {NAV_LINKS.map(l => (
                <li key={l.label}>
                  <a href={l.href} style={{ fontFamily:"'Jost',sans-serif", fontWeight:200, fontSize:"13px", color:"rgba(255,255,255,0.38)", textDecoration:"none", transition:"color 0.3s ease" }}
                    onMouseEnter={e => e.target.style.color=G_LIGHT}
                    onMouseLeave={e => e.target.style.color="rgba(255,255,255,0.38)"}
                  >{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", fontWeight:400, letterSpacing:"0.2em", textTransform:"uppercase", color:WHITE, marginBottom:"18px" }}>Contact</div>
            <div style={{ display:"flex", flexDirection:"column", gap:"12px" }}>
              <a href="tel:0731644105"        style={{ fontFamily:"'Jost',sans-serif", fontWeight:200, fontSize:"13px", color:"rgba(255,255,255,0.38)", textDecoration:"none" }}>📞 0731 644 105</a>
              <a href="https://wa.me/254731644105" target="_blank" rel="noreferrer" style={{ fontFamily:"'Jost',sans-serif", fontWeight:200, fontSize:"13px", color:"rgba(255,255,255,0.38)", textDecoration:"none" }}>💬 WhatsApp Us</a>
              <a href="https://instagram.com/linen_cotton.apparel" target="_blank" rel="noreferrer" style={{ fontFamily:"'Jost',sans-serif", fontWeight:200, fontSize:"13px", color:"rgba(255,255,255,0.38)", textDecoration:"none" }}>📸 @linen_cotton.apparel</a>
              <span style={{ fontFamily:"'Jost',sans-serif", fontWeight:200, fontSize:"13px", color:"rgba(255,255,255,0.38)" }}>📍 Mombasa, Kenya</span>
            </div>
          </div>
        </div>

        <div style={{ maxWidth:"1100px", margin:"0 auto", paddingTop:"24px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"10px" }}>
          <p style={{ fontFamily:"'Jost',sans-serif", fontSize:"11px", fontWeight:200, letterSpacing:"0.06em", color:"rgba(255,255,255,0.26)" }}>
            © 2025 Linen & Cotton Apparel. All rights reserved.
          </p>
          <p style={{ fontFamily:"'Jost',sans-serif", fontSize:"11px", fontWeight:200, color:"rgba(255,255,255,0.26)" }}>
            Mombasa · Delivering across Kenya 🇰🇪
          </p>
        </div>
      </footer>
    </div>
  );
}