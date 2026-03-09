import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Our Clothes", "About Us", "Contact Us"];

const PRODUCTS = [
  {
    id: 1,
    name: "Striped Linen Shorts — Pink & White",
    category: "Shorts",
    price: "KSh 2,800",
    description: "Light, breathable linen shorts with bold pink and white stripes. Perfect for a hot Mombasa day or a weekend out. Available in multiple sizes.",
    img: "https://images.unsplash.com/photo-1687226426353-498d40ec6fbf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGxpbmVuJTIwc2hvcnRzfGVufDB8fDB8fHww",
    colors: ["Pink & White", "Green & White", "Brown & White"],
  },
  {
    id: 2,
    name: "Linen Shirt — Classic White",
    category: "Shirts",
    price: "KSh 3,200",
    description: "A clean, well-cut white linen shirt that keeps you cool all day. Great for work, casual outings or the beach.",
    img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700&q=85",
    colors: ["White", "Cream", "Light Blue"],
  },
  {
    id: 3,
    name: "Cotton Striped Shorts — Green & White",
    category: "Shorts",
    price: "KSh 2,500",
    description: "Fresh green and white cotton shorts, light enough for the coast heat. Easy to wear, easy to love.",
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700&q=85",
    colors: ["Green & White", "Blue & White"],
  },
  {
    id: 4,
    name: "Linen Trousers — Natural Beige",
    category: "Trousers",
    price: "KSh 4,500",
    description: "Relaxed, straight-cut linen trousers in natural beige. Pairs well with anything and keeps you comfortable all day long.",
    img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=700&q=85",
    colors: ["Beige", "White", "Olive"],
  },
  {
    id: 5,
    name: "Linen Dress — Stripe Collection",
    category: "Dresses",
    price: "KSh 4,200",
    description: "A flowy linen dress with the signature stripe pattern. Comfortable, stylish and ideal for the Kenyan coast weather.",
    img: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=700&q=85",
    colors: ["Pink & White", "Green & White", "Navy & White"],
  },
  {
    id: 6,
    name: "Cotton Polo — Clean & Simple",
    category: "Shirts",
    price: "KSh 2,900",
    description: "A well-fitted cotton polo shirt that works for any occasion. Soft on the skin, smart on the eye.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=85",
    colors: ["White", "Sage Green", "Sky Blue"],
  },
];

const CATEGORIES = ["All", "Shorts", "Shirts", "Trousers", "Dresses"];

function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const fn = () => setY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return y;
}

function useFadeIn(threshold = 0.12) {
  const ref = useRef(null);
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
      transform: visible ? "translateY(0)" : "translateY(24px)",
      transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

// ── Lightbox ──
function Lightbox({ product, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(20,40,30,0.88)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "24px",
        backdropFilter: "blur(6px)",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "#fff", maxWidth: "840px", width: "100%",
          display: "grid", gridTemplateColumns: "1fr 1fr",
          boxShadow: "0 32px 80px rgba(0,0,0,0.3)",
          position: "relative",
          maxHeight: "90vh", overflow: "hidden",
        }}
      >
        <img
          src={product.img}
          alt={product.name}
          style={{ width: "100%", height: "100%", objectFit: "cover", maxHeight: "500px" }}
        />
        <div style={{ padding: "44px 40px", overflowY: "auto", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 400, letterSpacing: "0.25em", textTransform: "uppercase", color: "#5a9e7a", marginBottom: "12px", display: "block" }}>
            {product.category}
          </span>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "30px", fontWeight: 400, lineHeight: 1.2, color: "#1e3d2f", marginBottom: "16px" }}>
            {product.name}
          </h2>
          <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500, fontSize: "22px", color: "#1e3d2f", marginBottom: "20px" }}>
            {product.price}
          </p>
          <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "14px", lineHeight: 1.8, color: "#4a6458", marginBottom: "28px" }}>
            {product.description}
          </p>
          <div style={{ marginBottom: "32px" }}>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase", color: "#1e3d2f", marginBottom: "10px" }}>
              Available Colours
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {product.colors.map(c => (
                <span key={c} style={{ fontFamily: "'Jost', sans-serif", fontSize: "12px", fontWeight: 300, padding: "6px 14px", border: "1px solid #5a9e7a", color: "#1e3d2f" }}>{c}</span>
              ))}
            </div>
          </div>
          <a
            href="#contact"
            onClick={onClose}
            style={{
              fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 400,
              letterSpacing: "0.2em", textTransform: "uppercase",
              background: "#1e3d2f", color: "#fff", padding: "16px 32px",
              textDecoration: "none", display: "inline-block", textAlign: "center",
              transition: "background 0.3s ease",
            }}
          >
            Ask About This Item
          </a>
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 300, color: "#7a9e8a", marginTop: "12px", textAlign: "center" }}>
            We deliver anywhere in Kenya
          </p>
        </div>
        <button
          onClick={onClose}
          style={{
            position: "absolute", top: "16px", right: "16px",
            background: "#1e3d2f", border: "none", color: "#fff",
            width: "36px", height: "36px", cursor: "pointer",
            fontSize: "18px", display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >×</button>
      </div>
    </div>
  );
}

export default function App() {
  const scrollY = useScrollY();
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState(null); // null | "sending" | "sent" | "error"

  useEffect(() => {
    const t = setTimeout(() => setHeroLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  const navScrolled = scrollY > 60;

  const G_DARK  = "#1e3d2f";
  const G_MID   = "#2a5240";
  const G_LIGHT = "#5a9e7a";
  const WHITE   = "#ffffff";
  const OFFWHT  = "#f5f7f4";

  const filteredProducts = activeCategory === "All"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);

  const handleFormChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleFormSubmit = () => {
    if (!form.name || !form.message) return;
    setFormStatus("sending");
    setTimeout(() => {
      setFormStatus("sent");
      setForm({ name: "", phone: "", email: "", message: "" });
    }, 1400);
  };

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", background: OFFWHT, color: G_DARK, overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::selection { background: #2a5240; color: #fff; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #f5f7f4; }
        ::-webkit-scrollbar-thumb { background: #2a5240; border-radius: 2px; }

        .nav-link {
          font-family: 'Jost', sans-serif; font-weight: 300;
          font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase;
          color: inherit; text-decoration: none;
          position: relative; padding-bottom: 2px;
        }
        .nav-link::after {
          content: ''; position: absolute; bottom: 0; left: 0;
          width: 0; height: 1px; background: currentColor;
          transition: width 0.3s ease;
        }
        .nav-link:hover::after { width: 100%; }

        .overline {
          font-family: 'Jost', sans-serif; font-size: 10px; font-weight: 400;
          letter-spacing: 0.28em; text-transform: uppercase; color: #5a9e7a;
        }
        .overline-light {
          font-family: 'Jost', sans-serif; font-size: 10px; font-weight: 400;
          letter-spacing: 0.28em; text-transform: uppercase;
          color: rgba(255,255,255,0.5);
        }

        .btn-dark {
          font-family: 'Jost', sans-serif; font-size: 11px; font-weight: 400;
          letter-spacing: 0.2em; text-transform: uppercase;
          background: #1e3d2f; color: #fff; border: none;
          padding: 16px 40px; cursor: pointer;
          transition: background 0.3s ease;
          text-decoration: none; display: inline-block;
        }
        .btn-dark:hover { background: #2a5240; }

        .btn-outline-light {
          font-family: 'Jost', sans-serif; font-size: 11px; font-weight: 400;
          letter-spacing: 0.2em; text-transform: uppercase;
          background: transparent; color: #fff;
          border: 1px solid rgba(255,255,255,0.5);
          padding: 14px 36px; cursor: pointer;
          transition: all 0.3s ease; text-decoration: none; display: inline-block;
        }
        .btn-outline-light:hover { background: rgba(255,255,255,0.1); border-color: #fff; }

        .cat-btn {
          font-family: 'Jost', sans-serif; font-size: 11px; font-weight: 300;
          letter-spacing: 0.15em; text-transform: uppercase;
          background: none; border: 1px solid rgba(30,61,47,0.25);
          padding: 10px 24px; cursor: pointer; color: #4a6458;
          transition: all 0.25s ease;
        }
        .cat-btn:hover { border-color: #1e3d2f; color: #1e3d2f; }
        .cat-btn.active { background: #1e3d2f; color: #fff; border-color: #1e3d2f; }

        .product-card {
          cursor: pointer; background: #fff;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          overflow: hidden;
        }
        .product-card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(30,61,47,0.12); }
        .product-card img { width: 100%; aspect-ratio: 3/4; object-fit: cover; display: block; transition: transform 0.6s ease; }
        .product-card:hover img { transform: scale(1.04); }

        .form-input {
          width: 100%; font-family: 'Jost', sans-serif; font-size: 14px;
          font-weight: 300; background: #fff; border: 1px solid rgba(30,61,47,0.2);
          padding: 14px 18px; color: #1e3d2f; outline: none;
          transition: border-color 0.3s ease;
        }
        .form-input:focus { border-color: #5a9e7a; }
        .form-input::placeholder { color: rgba(30,61,47,0.35); }

        .ticker {
          display: flex; gap: 80px;
          animation: ticker 28s linear infinite; white-space: nowrap;
        }
        @keyframes ticker {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        .divider-g { width: 44px; height: 1px; background: #5a9e7a; display: inline-block; vertical-align: middle; }

        @media (max-width: 900px) {
          .desk-nav { display: none !important; }
          .hero-h1 { font-size: 52px !important; }
          .prod-grid { grid-template-columns: 1fr 1fr !important; }
          .ft-grid  { grid-template-columns: 1fr 1fr !important; }
          .about-grid { grid-template-columns: 1fr !important; }
          .lightbox-inner { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          .prod-grid { grid-template-columns: 1fr !important; }
          .hero-h1 { font-size: 40px !important; }
        }
      `}</style>

      {/* ── LIGHTBOX ── */}
      {selectedProduct && <Lightbox product={selectedProduct} onClose={() => setSelectedProduct(null)} />}

      {/* ── NAVBAR ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "20px 48px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: navScrolled ? "rgba(245,247,244,0.97)" : "transparent",
        backdropFilter: navScrolled ? "blur(14px)" : "none",
        borderBottom: navScrolled ? "1px solid rgba(90,158,122,0.18)" : "none",
        transition: "all 0.5s ease",
      }}>
        <div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", fontWeight: 400, letterSpacing: "0.08em", color: navScrolled ? G_DARK : WHITE, lineHeight: 1 }}>
            Linen & Cotton
          </div>
          <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "8px", fontWeight: 400, letterSpacing: "0.35em", textTransform: "uppercase", color: navScrolled ? G_LIGHT : "rgba(255,255,255,0.55)", marginTop: "3px" }}>
            Apparel · Mombasa
          </div>
        </div>

        <div className="desk-nav" style={{ display: "flex", gap: "40px", color: navScrolled ? G_DARK : WHITE }}>
          {NAV_LINKS.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/ /g, "-")}`} className="nav-link">{l}</a>
          ))}
        </div>

        <div style={{ color: navScrolled ? G_DARK : WHITE }}>
          <a href="#contact" className="nav-link" style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px" }}>
            📞 0731 644 105
          </a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{ position: "relative", height: "100vh", minHeight: "600px", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "url('https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1800&q=85') center/cover",
          transform: `translateY(${scrollY * 0.3}px)`,
        }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(145deg, rgba(30,61,47,0.80) 0%, rgba(30,61,47,0.45) 55%, rgba(30,61,47,0.15) 100%)" }} />

        {/* Corner marks */}
        <div style={{ position: "absolute", top: "88px", left: "48px", width: "52px", height: "52px", borderTop: `1px solid ${G_LIGHT}`, borderLeft: `1px solid ${G_LIGHT}`, opacity: 0.55 }} />
        <div style={{ position: "absolute", bottom: "48px", right: "48px", width: "52px", height: "52px", borderBottom: `1px solid ${G_LIGHT}`, borderRight: `1px solid ${G_LIGHT}`, opacity: 0.55 }} />

        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 48px 0 60px", maxWidth: "780px" }}>
          <div className="overline-light" style={{ marginBottom: "20px", opacity: heroLoaded ? 1 : 0, transform: heroLoaded ? "none" : "translateY(16px)", transition: "all 0.9s ease 0.2s" }}>
            Based in Mombasa · Delivering Across Kenya
          </div>

          <h1 className="hero-h1" style={{
            fontSize: "88px", fontWeight: 300, lineHeight: 0.95,
            color: WHITE, letterSpacing: "-0.01em", fontStyle: "italic",
            opacity: heroLoaded ? 1 : 0, transform: heroLoaded ? "none" : "translateY(28px)",
            transition: "all 1.1s ease 0.4s",
          }}>
            Feel Good,<br />Look Great.
          </h1>

          <p style={{
            fontFamily: "'Jost', sans-serif", fontWeight: 200, fontSize: "16px",
            color: "rgba(255,255,255,0.78)", lineHeight: 1.8,
            marginTop: "24px", maxWidth: "420px",
            opacity: heroLoaded ? 1 : 0, transform: heroLoaded ? "none" : "translateY(16px)",
            transition: "all 0.9s ease 0.7s",
          }}>
            Handpicked linen and cotton clothes made for Kenya's climate. Light, comfortable and good looking — for every occasion.
          </p>

          <div style={{ marginTop: "40px", display: "flex", gap: "14px", flexWrap: "wrap", opacity: heroLoaded ? 1 : 0, transform: heroLoaded ? "none" : "translateY(16px)", transition: "all 0.9s ease 1s" }}>
            <a href="#our-clothes" className="btn-dark" style={{ background: WHITE, color: G_DARK }}>View Our Clothes</a>
            <a href="#contact" className="btn-outline-light">Get in Touch</a>
          </div>
        </div>

        <div style={{ position: "absolute", bottom: "40px", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", opacity: heroLoaded ? 0.45 : 0, transition: "opacity 1s ease 1.6s" }}>
          <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.28em", textTransform: "uppercase", color: WHITE }}>Scroll</div>
          <div style={{ width: "1px", height: "40px", background: "rgba(255,255,255,0.4)" }} />
        </div>
      </section>

      {/* ── TICKER ── */}
      <div style={{ background: G_DARK, padding: "13px 0", overflow: "hidden" }}>
        <div style={{ display: "flex", overflow: "hidden" }}>
          <div className="ticker">
            {Array(8).fill(null).map((_, i) => (
              <span key={i} style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 300, letterSpacing: "0.28em", textTransform: "uppercase", color: "rgba(255,255,255,0.38)" }}>
                Linen & Cotton Apparel &nbsp;·&nbsp; Mombasa, Kenya &nbsp;·&nbsp; Delivery Countrywide &nbsp;·&nbsp; @linen_cotton.apparel
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── WHY LINEN ── */}
      <FadeSection>
        <section style={{ padding: "100px 60px", maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "64px" }} className="about-grid">
            <div style={{ flex: "0 0 1px", width: "1px", height: "160px", background: G_LIGHT, flexShrink: 0 }} />
            <div>
              <p className="overline" style={{ marginBottom: "20px" }}>Why Linen & Cotton?</p>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "44px", fontWeight: 300, fontStyle: "italic", lineHeight: 1.15, color: G_DARK, maxWidth: "640px", marginBottom: "24px" }}>
                Clothes made for Kenya's weather — and your lifestyle.
              </h2>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "15px", lineHeight: 1.85, color: "#4a6458", maxWidth: "600px" }}>
                Linen and cotton are natural fabrics that breathe. They keep you cool when it's hot, they look sharp, and they feel great on your skin. We hand-select every piece to make sure you're getting quality clothes at fair prices — whether you're in Mombasa, Nairobi, Kisumu or anywhere in between.
              </p>
              <div style={{ marginTop: "36px", display: "flex", gap: "48px", flexWrap: "wrap" }}>
                {[["100%", "Natural fabric"], ["Countrywide", "Delivery"], ["Fair", "Prices"]].map(([n, l]) => (
                  <div key={l} style={{ borderLeft: `2px solid ${G_LIGHT}`, paddingLeft: "16px" }}>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "32px", fontWeight: 300, color: G_DARK }}>{n}</div>
                    <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 300, letterSpacing: "0.15em", textTransform: "uppercase", color: G_LIGHT, marginTop: "4px" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </FadeSection>

      {/* ── PRODUCTS ── */}
      <section id="our-clothes" style={{ padding: "80px 48px 120px", background: WHITE }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
          <FadeSection>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <p className="overline" style={{ marginBottom: "14px" }}>What We Have</p>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "46px", fontWeight: 300, fontStyle: "italic", color: G_DARK, marginBottom: "12px" }}>
                Our Clothes
              </h2>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "14px", color: "#4a6458", maxWidth: "480px", margin: "0 auto 32px" }}>
                Click on any item to see more details. Like something? Reach out and we'll sort you out.
              </p>

              {/* Category filter */}
              <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    className={`cat-btn${activeCategory === cat ? " active" : ""}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </FadeSection>

          <div className="prod-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
            {filteredProducts.map((p, i) => (
              <FadeSection key={p.id} delay={i * 80}>
                <div className="product-card" onClick={() => setSelectedProduct(p)}>
                  <div style={{ overflow: "hidden", position: "relative" }}>
                    <img src={p.img} alt={p.name} />
                    <div style={{
                      position: "absolute", inset: 0,
                      background: "rgba(30,61,47,0)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      transition: "background 0.3s ease",
                    }}
                      onMouseEnter={e => e.currentTarget.style.background = "rgba(30,61,47,0.25)"}
                      onMouseLeave={e => e.currentTarget.style.background = "rgba(30,61,47,0)"}
                    >
                      <span style={{
                        fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 400,
                        letterSpacing: "0.2em", textTransform: "uppercase",
                        color: WHITE, background: G_DARK, padding: "12px 24px",
                        opacity: 0, transition: "opacity 0.3s ease",
                      }}
                        onMouseEnter={e => e.currentTarget.style.opacity = "1"}
                      >
                        View Details
                      </span>
                    </div>
                  </div>
                  <div style={{ padding: "20px 20px 24px" }}>
                    <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 400, letterSpacing: "0.2em", textTransform: "uppercase", color: G_LIGHT, display: "block", marginBottom: "6px" }}>
                      {p.category}
                    </span>
                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", fontWeight: 400, lineHeight: 1.3, color: G_DARK, marginBottom: "8px" }}>
                      {p.name}
                    </h3>
                    <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500, fontSize: "16px", color: G_DARK }}>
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
      <section style={{ background: G_DARK, padding: "100px 60px" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <FadeSection>
            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <p className="overline-light" style={{ marginBottom: "14px" }}>Simple Process</p>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "42px", fontWeight: 300, fontStyle: "italic", color: WHITE, marginBottom: "12px" }}>
                How to Get Your Order
              </h2>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "14px", color: "rgba(255,255,255,0.55)", maxWidth: "420px", margin: "0 auto" }}>
                It's easy. No complicated checkout needed.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "40px" }}>
              {[
                ["01", "Browse & Pick", "Look through our clothes and find what you like. Click to see all the details and available colours."],
                ["02", "Send Us a Message", "Fill in the contact form or WhatsApp us directly. Tell us what you want, your size and location."],
                ["03", "We Deliver to You", "We'll confirm your order and arrange delivery anywhere in Kenya. Fast and reliable."],
              ].map(([num, title, desc]) => (
                <div key={num} style={{ textAlign: "center", padding: "0 16px" }}>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "52px", fontWeight: 300, color: G_LIGHT, lineHeight: 1, marginBottom: "16px" }}>{num}</div>
                  <h3 style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase", color: WHITE, marginBottom: "12px" }}>{title}</h3>
                  <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 200, fontSize: "13px", lineHeight: 1.8, color: "rgba(255,255,255,0.55)" }}>{desc}</p>
                </div>
              ))}
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── ABOUT US ── */}
      <section id="about-us" style={{ background: OFFWHT, padding: "120px 60px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <FadeSection>
            <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
              <div style={{ position: "relative" }}>
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                  alt="About Us"
                  style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover" }}
                />
                <div style={{ position: "absolute", bottom: "-20px", right: "-20px", background: G_LIGHT, padding: "24px 28px", minWidth: "160px" }}>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "38px", fontWeight: 300, color: WHITE, lineHeight: 1 }}>KE</div>
                  <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", fontWeight: 400, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.8)", marginTop: "4px" }}>Made for Kenya</div>
                </div>
              </div>

              <div>
                <p className="overline" style={{ marginBottom: "20px" }}>About Us</p>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "46px", fontWeight: 300, fontStyle: "italic", lineHeight: 1.1, color: G_DARK, marginBottom: "24px" }}>
                  We're a small brand from Mombasa with a big love for good clothes.
                </h2>
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "14px", lineHeight: 1.9, color: "#4a6458", marginBottom: "18px" }}>
                  Linen & Cotton Apparel was started because we believed good quality, breathable clothing shouldn't be hard to find in Kenya. We source linen and cotton fabrics carefully and make sure every piece we sell is something we'd happily wear ourselves.
                </p>
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "14px", lineHeight: 1.9, color: "#4a6458", marginBottom: "36px" }}>
                  We're based in Mombasa but we deliver all over Kenya — Nairobi, Kisumu, Nakuru, Eldoret, and everywhere in between. If you can receive a parcel, we can get your order to you.
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <span className="divider-g" />
                  <a href="https://instagram.com/linen_cotton.apparel" target="_blank" rel="noreferrer" style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 300, letterSpacing: "0.15em", color: G_LIGHT, textDecoration: "none" }}>
                    @linen_cotton.apparel
                  </a>
                </div>
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ background: WHITE, padding: "120px 60px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <FadeSection>
            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <p className="overline" style={{ marginBottom: "14px" }}>Get in Touch</p>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "46px", fontWeight: 300, fontStyle: "italic", color: G_DARK, marginBottom: "14px" }}>
                Want to place an order?
              </h2>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "15px", lineHeight: 1.8, color: "#4a6458", maxWidth: "480px", margin: "0 auto" }}>
                Send us a message and we'll get back to you quickly. Tell us what you're looking for, your size, and where you need it delivered.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "start" }}>
              {/* Form */}
              <div>
                {formStatus === "sent" ? (
                  <div style={{ padding: "48px 32px", textAlign: "center", border: `1px solid ${G_LIGHT}`, background: "#f0f9f4" }}>
                    <div style={{ fontSize: "40px", marginBottom: "16px" }}>✓</div>
                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", fontWeight: 400, color: G_DARK, marginBottom: "12px" }}>Message Sent!</h3>
                    <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "14px", color: "#4a6458", lineHeight: 1.7, marginBottom: "24px" }}>
                      Thanks for reaching out. We'll get back to you as soon as possible.
                    </p>
                    <button onClick={() => setFormStatus(null)} style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", background: "none", border: `1px solid ${G_LIGHT}`, color: G_DARK, padding: "12px 28px", cursor: "pointer" }}>
                      Send Another
                    </button>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    <div>
                      <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 400, letterSpacing: "0.2em", textTransform: "uppercase", color: G_DARK, display: "block", marginBottom: "8px" }}>
                        Your Name *
                      </label>
                      <input name="name" value={form.name} onChange={handleFormChange} className="form-input" placeholder="e.g. John Kamau" />
                    </div>
                    <div>
                      <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 400, letterSpacing: "0.2em", textTransform: "uppercase", color: G_DARK, display: "block", marginBottom: "8px" }}>
                        Phone Number
                      </label>
                      <input name="phone" value={form.phone} onChange={handleFormChange} className="form-input" placeholder="e.g. 0712 345 678" />
                    </div>
                    <div>
                      <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 400, letterSpacing: "0.2em", textTransform: "uppercase", color: G_DARK, display: "block", marginBottom: "8px" }}>
                        Email Address
                      </label>
                      <input name="email" value={form.email} onChange={handleFormChange} className="form-input" type="email" placeholder="yourname@email.com" />
                    </div>
                    <div>
                      <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 400, letterSpacing: "0.2em", textTransform: "uppercase", color: G_DARK, display: "block", marginBottom: "8px" }}>
                        Your Message *
                      </label>
                      <textarea
                        name="message" value={form.message} onChange={handleFormChange}
                        className="form-input"
                        rows={5}
                        placeholder="Tell us what you'd like — item name, colour, size, and your delivery location."
                        style={{ resize: "vertical" }}
                      />
                    </div>
                    <button
                      onClick={handleFormSubmit}
                      disabled={formStatus === "sending"}
                      className="btn-dark"
                      style={{ alignSelf: "flex-start", opacity: formStatus === "sending" ? 0.6 : 1 }}
                    >
                      {formStatus === "sending" ? "Sending..." : "Send Message"}
                    </button>
                  </div>
                )}
              </div>

              {/* Contact info */}
              <div style={{ paddingTop: "8px" }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", fontWeight: 400, fontStyle: "italic", color: G_DARK, marginBottom: "32px" }}>
                  Other ways to reach us
                </h3>

                {[
                  { icon: "📞", label: "Call or WhatsApp", value: "0731 644 105", sub: "Available Mon–Sat, 8am–7pm" },
                  { icon: "📸", label: "Instagram", value: "@linen_cotton.apparel", sub: "DM us anytime" },
                  { icon: "📍", label: "Location", value: "Mombasa, Kenya", sub: "We deliver countrywide" },
                ].map(({ icon, label, value, sub }) => (
                  <div key={label} style={{ display: "flex", gap: "18px", marginBottom: "32px", alignItems: "flex-start" }}>
                    <div style={{ width: "44px", height: "44px", background: OFFWHT, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "20px" }}>
                      {icon}
                    </div>
                    <div>
                      <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 400, letterSpacing: "0.18em", textTransform: "uppercase", color: G_LIGHT, marginBottom: "4px" }}>{label}</div>
                      <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", fontWeight: 400, color: G_DARK, marginBottom: "2px" }}>{value}</div>
                      <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "12px", fontWeight: 300, color: "#7a9e8a" }}>{sub}</div>
                    </div>
                  </div>
                ))}

                <div style={{ background: OFFWHT, padding: "20px 24px", borderLeft: `3px solid ${G_LIGHT}` }}>
                  <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "13px", lineHeight: 1.8, color: "#4a6458" }}>
                    💚 We deliver to <strong style={{ color: G_DARK }}>Nairobi, Mombasa, Kisumu, Nakuru, Eldoret, Thika</strong> and everywhere else in Kenya through trusted courier services.
                  </p>
                </div>
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#111f18", padding: "60px 60px 32px" }}>
        <div className="ft-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "48px", maxWidth: "1100px", margin: "0 auto", paddingBottom: "48px", borderBottom: "1px solid rgba(90,158,122,0.1)" }}>
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "21px", fontWeight: 400, letterSpacing: "0.08em", color: WHITE, marginBottom: "4px" }}>Linen & Cotton</div>
            <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "8px", letterSpacing: "0.35em", textTransform: "uppercase", color: G_LIGHT, marginBottom: "20px" }}>Apparel · Mombasa</div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 200, fontSize: "13px", lineHeight: 1.85, color: "rgba(255,255,255,0.45)", maxWidth: "260px" }}>
              Good quality linen and cotton clothes, made for Kenya's weather. Based in Mombasa, delivering countrywide.
            </p>
          </div>

          <div>
            <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 400, letterSpacing: "0.2em", textTransform: "uppercase", color: WHITE, marginBottom: "20px" }}>Quick Links</div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
              {["Our Clothes", "About Us", "Contact Us"].map(l => (
                <li key={l}>
                  <a href={`#${l.toLowerCase().replace(/ /g, "-")}`} style={{ fontFamily: "'Jost', sans-serif", fontWeight: 200, fontSize: "13px", color: "rgba(255,255,255,0.4)", textDecoration: "none", transition: "color 0.3s ease" }}
                    onMouseEnter={e => e.target.style.color = G_LIGHT}
                    onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.4)"}
                  >{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 400, letterSpacing: "0.2em", textTransform: "uppercase", color: WHITE, marginBottom: "20px" }}>Contact</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <a href="tel:0731644105" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 200, fontSize: "13px", color: "rgba(255,255,255,0.4)", textDecoration: "none" }}>📞 0731 644 105</a>
              <a href="https://instagram.com/linen_cotton.apparel" target="_blank" rel="noreferrer" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 200, fontSize: "13px", color: "rgba(255,255,255,0.4)", textDecoration: "none" }}>📸 @linen_cotton.apparel</a>
              <span style={{ fontFamily: "'Jost', sans-serif", fontWeight: 200, fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>📍 Mombasa, Kenya</span>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: "1100px", margin: "0 auto", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 200, letterSpacing: "0.06em", color: "rgba(255,255,255,0.28)" }}>
            © 2025 Linen & Cotton Apparel. All rights reserved.
          </p>
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 200, color: "rgba(255,255,255,0.28)" }}>
            Mombasa · Delivering across Kenya 🇰🇪
          </p>
        </div>
      </footer>
    </div>
  );
}