import { useState, useEffect, useRef } from "react";

const COLORS = {
  cream: "#FFF8F0",
  softWhite: "#FFFFFF",
  clay: "#E8C9A0",
  dustyRose: "#E8A598",
  skyBlue: "#A8CADE",
  mintGreen: "#A8D5B5",
  sunYellow: "#F5D06A",
  charcoal: "#2C2C2C",
  warmGray: "#7A7A7A",
  lightGray: "#F0EFED",
  accent: "#D4614B",
};

const products = [
  { id: 1, name: "Safari Animals Set", price: 299, originalPrice: 399, emoji: "🦁", category: "Animals", pieces: 6, age: "3+", difficulty: "Easy", colors: 8, rating: 4.8, reviews: 124, badge: "Bestseller", desc: "Lion, elephant, giraffe, zebra, hippo & rhino — ready to paint and display." },
  { id: 2, name: "Fairy Castle Kit", price: 449, originalPrice: 549, emoji: "🏰", category: "Fantasy", pieces: 4, age: "5+", difficulty: "Medium", colors: 12, rating: 4.9, reviews: 89, badge: "New", desc: "A dreamy castle with turrets, a drawbridge, and a tiny fairy door." },
  { id: 3, name: "Dinosaur World", price: 349, originalPrice: 449, emoji: "🦕", category: "Dinosaurs", pieces: 5, age: "4+", difficulty: "Easy", colors: 10, rating: 4.7, reviews: 201, badge: "Top Rated", desc: "T-Rex, Triceratops, Brachiosaurus, Stegosaurus & Pterodactyl." },
  { id: 4, name: "Ocean Friends", price: 279, originalPrice: 349, emoji: "🐠", category: "Ocean", pieces: 6, age: "3+", difficulty: "Easy", colors: 8, rating: 4.6, reviews: 67, badge: null, desc: "Clownfish, starfish, turtle, whale, crab & seahorse." },
  { id: 5, name: "Space Explorer Pack", price: 499, originalPrice: 599, emoji: "🚀", category: "Space", pieces: 5, age: "6+", difficulty: "Hard", colors: 14, rating: 4.9, reviews: 43, badge: "New", desc: "Rocket, astronaut, Saturn, moon & alien — glow-in-dark paint included." },
  { id: 6, name: "Farm Animals Starter", price: 199, originalPrice: 249, emoji: "🐄", category: "Animals", pieces: 4, age: "3+", difficulty: "Easy", colors: 6, rating: 4.5, reviews: 155, badge: null, desc: "Cow, pig, sheep & chicken — perfect first kit for tiny hands." },
  { id: 7, name: "Princess & Dragon", price: 379, originalPrice: 479, emoji: "🐉", category: "Fantasy", pieces: 3, age: "5+", difficulty: "Medium", colors: 12, rating: 4.8, reviews: 92, badge: null, desc: "A princess, her friendly dragon & a magical wishing well." },
  { id: 8, name: "Vehicle Mania", price: 329, originalPrice: 399, emoji: "🚗", category: "Vehicles", pieces: 6, age: "4+", difficulty: "Easy", colors: 10, rating: 4.7, reviews: 78, badge: null, desc: "Race car, fire truck, airplane, boat, train & helicopter." },
];

const categories = ["All", "Animals", "Fantasy", "Dinosaurs", "Ocean", "Space", "Vehicles"];

const badgeColors = {
  "Bestseller": { bg: "#F5D06A", text: "#2C2C2C" },
  "New": { bg: "#A8CADE", text: "#2C2C2C" },
  "Top Rated": { bg: "#A8D5B5", text: "#2C2C2C" },
};

// ── SELLER DETAILS — change these ─────────────────────────────────
const SELLER = {
  name: "PaintCraft",
  email: "hello@paintcraft.in",
  phone: "+91 98765 43210",
  city: "Chennai, Tamil Nadu",
  instagram: "https://instagram.com/paintcraft.in",   // change to your handle
  telegram: "https://t.me/paintcraft",                // change to your username
  tagline: "Making art kits kids actually finish — since 2022.",
};

export default function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchHistory, setSearchHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem("pc_search_history") || "[]"); } catch { return []; }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [toastMsg, setToastMsg] = useState("");
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", city: "", pincode: "", payment: "upi" });
  const [menuOpen, setMenuOpen] = useState(false);
  const [userReviews, setUserReviews] = useState([
    { name: "Priya S.", city: "Chennai", stars: 5, text: "My 5-year-old painted the safari set in one afternoon and hasn't stopped talking about it!", kit: "Safari Animals Set" },
    { name: "Rahul M.", city: "Mumbai", stars: 5, text: "Ordered the Space pack for my son's birthday. The glow-in-dark feature blew his mind!", kit: "Space Explorer Pack" },
    { name: "Ananya K.", city: "Bangalore", stars: 5, text: "The Fairy Castle is gorgeous. My daughter repainted it three times — each version is different.", kit: "Fairy Castle Kit" },
  ]);
  const [reviewForm, setReviewForm] = useState({ name: "", city: "", stars: 5, text: "", kit: "" });

  const showToast = (msg) => { setToastMsg(msg); setTimeout(() => setToastMsg(""), 2500); };

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`${product.name} added to cart!`);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, delta) => setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  const toggleWishlist = (id) => setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const handleSearch = (val) => {
    setSearchQuery(val);
    if (val.trim() && !searchHistory.includes(val.trim())) {
      const newHistory = [val.trim(), ...searchHistory].slice(0, 6);
      setSearchHistory(newHistory);
      localStorage.setItem("pc_search_history", JSON.stringify(newHistory));
    }
  };

  const clearHistory = () => { setSearchHistory([]); localStorage.removeItem("pc_search_history"); };

  const filteredProducts = products.filter(p => {
    const catMatch = activeCategory === "All" || p.category === activeCategory;
    const searchMatch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return catMatch && searchMatch;
  });

  const validateForm = () => {
    const errors = {};
    if (!form.name.trim()) errors.name = "Name is required";
    if (!form.email.trim()) errors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errors.email = "Enter a valid email";
    if (!form.phone.trim()) errors.phone = "Phone is required";
    else if (!/^\d{10}$/.test(form.phone.replace(/\s/g, ""))) errors.phone = "Enter a valid 10-digit phone";
    if (!form.address.trim()) errors.address = "Address is required";
    if (!form.city.trim()) errors.city = "City is required";
    if (!form.pincode.trim()) errors.pincode = "Pincode is required";
    else if (!/^\d{6}$/.test(form.pincode)) errors.pincode = "Enter a valid 6-digit pincode";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const placeOrder = () => {
    setOrderPlaced(true);
    setCart([]);
    setCartOpen(false);
    setPage("home");
    showToast("🎉 Order placed! Check your email.");
  };

  const submitReview = () => {
    if (!reviewForm.name.trim() || !reviewForm.text.trim()) { showToast("Please fill name and review!"); return; }
    setUserReviews(prev => [{ ...reviewForm, kit: reviewForm.kit || "General" }, ...prev]);
    setReviewForm({ name: "", city: "", stars: 5, text: "", kit: "" });
    showToast("✅ Review submitted! Thank you.");
  };

  const renderStars = (n) => {
    const full = Math.round(n);
    return "★".repeat(full) + "☆".repeat(5 - full);
  };

  const navTo = (p) => { setPage(p); setMenuOpen(false); };

  // ── PRODUCT CARD ────────────────────────────────────────────────
  const ProductCard = ({ product: p }) => (
    <div style={{ background: COLORS.softWhite, borderRadius: 20, overflow: "hidden", boxShadow: "0 2px 16px rgba(0,0,0,0.07)", transition: "transform .15s, box-shadow .15s", cursor: "pointer" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,0,0,0.12)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.07)"; }}>
      <div style={{ background: COLORS.lightGray, padding: "28px 20px", textAlign: "center", fontSize: 64, position: "relative" }}>
        {p.emoji}
        {p.badge && <span style={{ position: "absolute", top: 12, left: 12, background: badgeColors[p.badge].bg, color: badgeColors[p.badge].text, fontSize: 11, fontWeight: 800, padding: "3px 10px", borderRadius: 12 }}>{p.badge}</span>}
        <button onClick={() => toggleWishlist(p.id)} style={{ position: "absolute", top: 10, right: 12, background: "none", border: "none", fontSize: 20, cursor: "pointer", color: wishlist.includes(p.id) ? COLORS.dustyRose : COLORS.warmGray }}>
          {wishlist.includes(p.id) ? "❤️" : "🤍"}
        </button>
      </div>
      <div style={{ padding: "16px 18px 20px" }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.accent, letterSpacing: 2, marginBottom: 4 }}>{p.category.toUpperCase()} · Age {p.age}</div>
        <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 6 }}>{p.name}</div>
        <div style={{ fontSize: 13, color: COLORS.warmGray, marginBottom: 10, lineHeight: 1.5 }}>{p.desc}</div>
        <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
          {[`${p.pieces} figures`, `${p.colors} colours`, p.difficulty].map(tag => (
            <span key={tag} style={{ background: COLORS.lightGray, fontSize: 11, padding: "3px 9px", borderRadius: 10, fontWeight: 600 }}>{tag}</span>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}>
          <span style={{ color: COLORS.sunYellow, fontSize: 14 }}>{renderStars(p.rating)}</span>
          <span style={{ fontWeight: 700, fontSize: 14 }}>{p.rating}</span>
          <span style={{ color: COLORS.warmGray, fontSize: 13 }}>({p.reviews})</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <span style={{ fontWeight: 900, fontSize: 20, color: COLORS.charcoal }}>₹{p.price}</span>
            <span style={{ fontSize: 13, color: COLORS.warmGray, textDecoration: "line-through", marginLeft: 8 }}>₹{p.originalPrice}</span>
          </div>
          <button onClick={() => addToCart(p)} style={{ background: COLORS.accent, color: "#fff", border: "none", borderRadius: 16, padding: "8px 16px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>+ Add</button>
        </div>
      </div>
    </div>
  );

  // ── HOME PAGE ────────────────────────────────────────────────────
  const HomePage = () => (
    <div>
      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg, #FFF1E6 0%, #FDE9D3 60%, #F9D5BF 100%)", padding: "64px 24px 48px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ fontSize: 72, marginBottom: 8, animation: "float 3s ease-in-out infinite" }}>🎨</div>
        <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: 4, color: COLORS.accent, textTransform: "uppercase", marginBottom: 12 }}>India's #1 Plaster Painting Kit</div>
        <h1 style={{ fontSize: "clamp(28px, 6vw, 48px)", fontWeight: 900, margin: "0 0 16px", lineHeight: 1.15, color: COLORS.charcoal }}>
          Paint. Dry. Display.<br /><span style={{ color: COLORS.accent }}>Repeat the Joy.</span>
        </h1>
        <p style={{ fontSize: 17, color: COLORS.warmGray, maxWidth: 480, margin: "0 auto 32px", lineHeight: 1.6 }}>
          Pre-cast plaster figures your child paints with safe, washable colours — then keeps forever as their own artwork.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => setPage("shop")} style={{ background: COLORS.accent, color: "#fff", border: "none", borderRadius: 24, padding: "14px 32px", fontWeight: 800, fontSize: 16, cursor: "pointer" }}>Shop All Kits →</button>
          <button onClick={() => setPage("about")} style={{ background: "transparent", color: COLORS.accent, border: `2px solid ${COLORS.accent}`, borderRadius: 24, padding: "14px 28px", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>How It Works</button>
        </div>
        <div style={{ position: "absolute", top: 20, left: "8%", fontSize: 32, opacity: 0.3 }}>🦁</div>
        <div style={{ position: "absolute", top: 40, right: "10%", fontSize: 28, opacity: 0.3 }}>🐉</div>
        <div style={{ position: "absolute", bottom: 16, left: "15%", fontSize: 24, opacity: 0.25 }}>🚀</div>
        <div style={{ position: "absolute", bottom: 20, right: "8%", fontSize: 30, opacity: 0.25 }}>🦕</div>
      </div>

      {/* Trust bar */}
      <div style={{ background: COLORS.charcoal, padding: "14px 24px", display: "flex", justifyContent: "center", gap: "clamp(16px, 4vw, 40px)", flexWrap: "wrap" }}>
        {[["🚚","Free delivery above ₹499"],["🎨","Safe & washable paints"],["♻️","Eco-friendly plaster"],["⭐","10,000+ happy families"]].map(([icon, text]) => (
          <span key={text} style={{ color: "#fff", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>{icon} {text}</span>
        ))}
      </div>

      {/* Featured products */}
      <div style={{ padding: "56px 24px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, color: COLORS.accent, textTransform: "uppercase", marginBottom: 8 }}>Top Picks</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 32, flexWrap: "wrap", gap: 12 }}>
          <h2 style={{ fontSize: "clamp(20px, 4vw, 30px)", fontWeight: 900, margin: 0 }}>Kids Can't Stop Painting These</h2>
          <button onClick={() => setPage("shop")} style={{ background: "none", border: "none", color: COLORS.accent, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>View all →</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 20 }}>
          {products.filter(p => p.badge).map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>

      {/* How it works */}
      <div style={{ background: COLORS.lightGray, padding: "56px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, color: COLORS.accent, textTransform: "uppercase", marginBottom: 8 }}>Simple process</div>
        <h2 style={{ fontSize: 28, fontWeight: 900, marginBottom: 40 }}>3 Steps to Pure Fun</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: 20, flexWrap: "wrap", maxWidth: 800, margin: "0 auto" }}>
          {[["📦","Unbox","Open your kit — plaster figure, paints & brush all inside."],["🎨","Paint","Brush on colours. Mix, blend, get creative — no rules!"],["✨","Display","Let it dry (20 mins) and show off your one-of-a-kind art."]].map(([icon, title, desc], i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 20, padding: "28px 20px", width: "min(200px, 100%)", boxShadow: "0 4px 16px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>{icon}</div>
              <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 8 }}>{title}</div>
              <div style={{ color: COLORS.warmGray, fontSize: 14, lineHeight: 1.5 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div style={{ padding: "56px 24px", maxWidth: 900, margin: "0 auto" }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, color: COLORS.accent, textTransform: "uppercase", marginBottom: 8, textAlign: "center" }}>Reviews</div>
        <h2 style={{ fontSize: 28, fontWeight: 900, textAlign: "center", marginBottom: 36 }}>What Parents Are Saying</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 20, marginBottom: 40 }}>
          {userReviews.map((r, i) => (
            <div key={i} style={{ background: COLORS.softWhite, borderRadius: 16, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <div style={{ color: COLORS.sunYellow, fontSize: 18, marginBottom: 8 }}>{renderStars(r.stars)}</div>
              <p style={{ fontSize: 14, color: COLORS.charcoal, lineHeight: 1.6, margin: "0 0 16px", fontStyle: "italic" }}>"{r.text}"</p>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{r.name}{r.city ? ` · ${r.city}` : ""}</div>
              <div style={{ fontSize: 12, color: COLORS.warmGray }}>{r.kit}</div>
            </div>
          ))}
        </div>

        {/* Write a review */}
        <div style={{ background: COLORS.lightGray, borderRadius: 20, padding: "28px 24px" }}>
          <h3 style={{ margin: "0 0 20px", fontWeight: 800, fontSize: 18 }}>Leave a Review ✍️</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 12, marginBottom: 12 }}>
            {[["Your name", "name", "text"], ["City (optional)", "city", "text"], ["Which kit?", "kit", "text"]].map(([label, key, type]) => (
              <div key={key}>
                <label style={{ fontSize: 12, fontWeight: 700, display: "block", marginBottom: 4 }}>{label}</label>
                <input type={type} value={reviewForm[key]} onChange={e => setReviewForm(f => ({ ...f, [key]: e.target.value }))}
                  style={{ width: "100%", padding: "9px 12px", borderRadius: 10, border: "1.5px solid #ddd", fontSize: 14, fontFamily: "inherit", boxSizing: "border-box" }} />
              </div>
            ))}
          </div>
          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 12, fontWeight: 700, display: "block", marginBottom: 4 }}>Rating</label>
            <div style={{ display: "flex", gap: 6 }}>
              {[1,2,3,4,5].map(n => (
                <button key={n} onClick={() => setReviewForm(f => ({ ...f, stars: n }))}
                  style={{ fontSize: 22, background: "none", border: "none", cursor: "pointer", color: n <= reviewForm.stars ? COLORS.sunYellow : "#ccc" }}>★</button>
              ))}
            </div>
          </div>
          <textarea rows={3} placeholder="Share your experience..." value={reviewForm.text} onChange={e => setReviewForm(f => ({ ...f, text: e.target.value }))}
            style={{ width: "100%", padding: "10px 14px", borderRadius: 12, border: "1.5px solid #ddd", fontSize: 14, fontFamily: "inherit", resize: "vertical", boxSizing: "border-box", marginBottom: 12 }} />
          <button onClick={submitReview} style={{ background: COLORS.accent, color: "#fff", border: "none", borderRadius: 14, padding: "11px 24px", fontWeight: 800, fontSize: 14, cursor: "pointer" }}>
            Submit Review →
          </button>
        </div>
      </div>

      {/* Contact via Instagram / Telegram */}
      <div style={{ background: "#fff", padding: "40px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: 22, fontWeight: 900, marginBottom: 8 }}>Bulk Orders or Questions?</h2>
        <p style={{ color: COLORS.warmGray, marginBottom: 24, fontSize: 15 }}>Chat with us directly — we reply fast!</p>
        <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
          <a href={SELLER.instagram} target="_blank" rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", gap: 8, background: "linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)", color: "#fff", padding: "12px 24px", borderRadius: 20, fontWeight: 700, fontSize: 15, textDecoration: "none" }}>
            📸 Instagram DM
          </a>
          <a href={SELLER.telegram} target="_blank" rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", gap: 8, background: "#0088cc", color: "#fff", padding: "12px 24px", borderRadius: 20, fontWeight: 700, fontSize: 15, textDecoration: "none" }}>
            ✈️ Telegram Chat
          </a>
        </div>
      </div>

      {/* CTA Banner */}
      <div style={{ background: COLORS.accent, padding: "48px 24px", textAlign: "center" }}>
        <h2 style={{ color: "#fff", fontSize: 28, fontWeight: 900, margin: "0 0 12px" }}>First kit? Get 15% off 🎉</h2>
        <p style={{ color: "rgba(255,255,255,.8)", margin: "0 0 24px", fontSize: 15 }}>Use code FIRSTPAINT at checkout.</p>
        <button onClick={() => setPage("shop")} style={{ background: "#fff", color: COLORS.accent, border: "none", borderRadius: 24, padding: "14px 32px", fontWeight: 800, fontSize: 16, cursor: "pointer" }}>Browse Kits →</button>
      </div>
    </div>
  );

  // ── SHOP PAGE ────────────────────────────────────────────────────
  const ShopPage = () => {
    const [showHistory, setShowHistory] = useState(false);
    const inputRef = useRef(null);
    return (
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px" }}>
        <h1 style={{ fontSize: "clamp(24px, 5vw, 32px)", fontWeight: 900, marginBottom: 4 }}>All Painting Kits</h1>
        <p style={{ color: COLORS.warmGray, marginBottom: 28 }}>Safe, mess-friendly & made for little hands.</p>
        <div style={{ display: "flex", gap: 12, marginBottom: 8, flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
            <input ref={inputRef} value={searchQuery}
              onChange={e => { setSearchQuery(e.target.value); setShowHistory(true); }}
              onFocus={() => setShowHistory(true)}
              onBlur={() => setTimeout(() => setShowHistory(false), 150)}
              placeholder="Search kits..."
              style={{ width: "100%", padding: "10px 16px", borderRadius: 20, border: "1.5px solid #ddd", fontSize: 14, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }}
            />
            {showHistory && searchHistory.length > 0 && (
              <div style={{ position: "absolute", top: "100%", left: 0, right: 0, background: "#fff", border: "1.5px solid #eee", borderRadius: 14, boxShadow: "0 4px 16px rgba(0,0,0,0.1)", zIndex: 50, overflow: "hidden", marginTop: 4 }}>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 14px 4px", fontSize: 11, color: COLORS.warmGray, fontWeight: 700 }}>
                  <span>RECENT SEARCHES</span>
                  <button onClick={clearHistory} style={{ background: "none", border: "none", color: COLORS.accent, fontSize: 11, fontWeight: 700, cursor: "pointer" }}>Clear</button>
                </div>
                {searchHistory.map((h, i) => (
                  <div key={i} onClick={() => { setSearchQuery(h); setShowHistory(false); }}
                    style={{ padding: "9px 14px", cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}
                    onMouseEnter={e => e.currentTarget.style.background = COLORS.lightGray}
                    onMouseLeave={e => e.currentTarget.style.background = ""}>
                    🕒 {h}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} style={{
              background: activeCategory === cat ? COLORS.accent : COLORS.softWhite,
              color: activeCategory === cat ? "#fff" : COLORS.charcoal,
              border: `1.5px solid ${activeCategory === cat ? COLORS.accent : "#ddd"}`,
              borderRadius: 16, padding: "7px 16px", fontWeight: 600, fontSize: 13, cursor: "pointer"
            }}>{cat}</button>
          ))}
        </div>
        {filteredProducts.length === 0
          ? <div style={{ textAlign: "center", padding: 64, color: COLORS.warmGray }}>No kits found. Try a different search. 🎨</div>
          : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 20 }}>
              {filteredProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
        }
      </div>
    );
  };

  // ── ABOUT PAGE ───────────────────────────────────────────────────
  const AboutPage = () => (
    <div style={{ maxWidth: 820, margin: "0 auto", padding: "56px 24px" }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, color: COLORS.accent, textTransform: "uppercase", marginBottom: 8 }}>Our Story</div>
      <h1 style={{ fontSize: "clamp(26px, 5vw, 36px)", fontWeight: 900, marginBottom: 20, lineHeight: 1.2 }}>We Make Art Kits<br />Kids Actually Finish</h1>
      <p style={{ fontSize: 16, color: COLORS.warmGray, lineHeight: 1.8, marginBottom: 28 }}>
        PaintCraft started in a Chennai garage in 2022 — a mum tired of half-finished craft kits collecting dust. Our plaster figures come pre-cast and dry fast, so every child walks away with a real piece of art they made themselves.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 20, marginBottom: 40 }}>
        {[["🧪","100% safe","All paints are EN-71 certified & washable from clothes."],["♻️","Eco plaster","Sourced from sustainable gypsum deposits in Rajasthan."],["📦","All-in-one","Every kit includes figure, paints, brush & display stand."],["🎓","Skill-building","Develops fine motor skills and creative confidence."]].map(([icon, title, desc]) => (
          <div key={title} style={{ background: COLORS.lightGray, borderRadius: 16, padding: 20 }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
            <div style={{ fontWeight: 800, marginBottom: 4 }}>{title}</div>
            <div style={{ color: COLORS.warmGray, fontSize: 14, lineHeight: 1.5 }}>{desc}</div>
          </div>
        ))}
      </div>
      <button onClick={() => setPage("shop")} style={{ background: COLORS.accent, color: "#fff", border: "none", borderRadius: 24, padding: "14px 32px", fontWeight: 800, fontSize: 16, cursor: "pointer" }}>Browse All Kits →</button>
    </div>
  );

  // ── CONTACT PAGE ─────────────────────────────────────────────────
  const ContactPage = () => (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "56px 24px" }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, color: COLORS.accent, textTransform: "uppercase", marginBottom: 8 }}>Get in touch</div>
      <h1 style={{ fontSize: 32, fontWeight: 900, marginBottom: 8 }}>We'd Love to Hear From You</h1>
      <p style={{ color: COLORS.warmGray, marginBottom: 32 }}>Questions, bulk orders, or just want to share your child's artwork — we're here.</p>

      {/* Direct chat buttons */}
      <div style={{ display: "flex", gap: 12, marginBottom: 32, flexWrap: "wrap" }}>
        <a href={SELLER.instagram} target="_blank" rel="noopener noreferrer"
          style={{ flex: 1, minWidth: 140, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "linear-gradient(135deg,#f09433,#dc2743,#bc1888)", color: "#fff", padding: "12px 16px", borderRadius: 16, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
          📸 Instagram DM
        </a>
        <a href={SELLER.telegram} target="_blank" rel="noopener noreferrer"
          style={{ flex: 1, minWidth: 140, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#0088cc", color: "#fff", padding: "12px 16px", borderRadius: 16, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
          ✈️ Telegram Chat
        </a>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {[["Your name","text"],["Email address","email"],["Message","textarea"]].map(([label, type]) => (
          <div key={label}>
            <label style={{ fontWeight: 700, fontSize: 13, display: "block", marginBottom: 6 }}>{label}</label>
            {type === "textarea"
              ? <textarea rows={5} style={{ width: "100%", padding: "10px 14px", borderRadius: 12, border: "1.5px solid #ddd", fontSize: 14, fontFamily: "inherit", resize: "vertical", boxSizing: "border-box" }} />
              : <input type={type} style={{ width: "100%", padding: "10px 14px", borderRadius: 12, border: "1.5px solid #ddd", fontSize: 14, fontFamily: "inherit", boxSizing: "border-box" }} />
            }
          </div>
        ))}
        <button onClick={() => showToast("Message sent! We'll reply in 24 hrs.")} style={{ background: COLORS.accent, color: "#fff", border: "none", borderRadius: 16, padding: "13px", fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
          Send Message
        </button>
      </div>
      <div style={{ marginTop: 40, display: "flex", gap: 24, flexWrap: "wrap" }}>
        {[[`📧`, SELLER.email],[`📞`, SELLER.phone],[`📍`, SELLER.city]].map(([icon, val]) => (
          <div key={val} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: COLORS.warmGray }}>{icon} {val}</div>
        ))}
      </div>
    </div>
  );

  // ── CART DRAWER ──────────────────────────────────────────────────
  const CartDrawer = () => (
    <div style={{ position: "fixed", inset: 0, zIndex: 200 }}>
      <div onClick={() => setCartOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)" }} />
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "min(380px, 100vw)", background: COLORS.softWhite, boxShadow: "-4px 0 24px rgba(0,0,0,0.15)", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ margin: 0, fontWeight: 900, fontSize: 20 }}>Your Cart ({cartCount})</h2>
          <button onClick={() => setCartOpen(false)} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: COLORS.warmGray }}>✕</button>
        </div>
        {cart.length === 0
          ? <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: COLORS.warmGray, gap: 12 }}>
              <div style={{ fontSize: 48 }}>🛒</div>
              <div style={{ fontWeight: 600 }}>Your cart is empty</div>
              <button onClick={() => { setCartOpen(false); setPage("shop"); }} style={{ background: COLORS.accent, color: "#fff", border: "none", borderRadius: 16, padding: "10px 20px", fontWeight: 700, cursor: "pointer" }}>Browse Kits</button>
            </div>
          : <>
              <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
                {cart.map(item => (
                  <div key={item.id} style={{ display: "flex", gap: 16, marginBottom: 20, paddingBottom: 20, borderBottom: "1px solid #f0f0f0" }}>
                    <div style={{ background: COLORS.lightGray, borderRadius: 12, width: 60, height: 60, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, flexShrink: 0 }}>{item.emoji}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 800, fontSize: 14 }}>{item.name}</div>
                      <div style={{ color: COLORS.warmGray, fontSize: 12, marginBottom: 8 }}>{item.category}</div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <button onClick={() => updateQty(item.id, -1)} style={{ width: 26, height: 26, borderRadius: "50%", border: "1.5px solid #ddd", background: "none", cursor: "pointer", fontWeight: 700 }}>−</button>
                          <span style={{ fontWeight: 700 }}>{item.qty}</span>
                          <button onClick={() => updateQty(item.id, 1)} style={{ width: 26, height: 26, borderRadius: "50%", border: "1.5px solid #ddd", background: "none", cursor: "pointer", fontWeight: 700 }}>+</button>
                        </div>
                        <div style={{ fontWeight: 800 }}>₹{item.price * item.qty}</div>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} style={{ background: "none", border: "none", color: COLORS.warmGray, cursor: "pointer", fontSize: 16, alignSelf: "flex-start" }}>✕</button>
                  </div>
                ))}
              </div>
              <div style={{ padding: "20px 24px", borderTop: "1px solid #eee" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ color: COLORS.warmGray }}>Subtotal</span><span style={{ fontWeight: 700 }}>₹{cartTotal}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                  <span style={{ color: COLORS.warmGray }}>Delivery</span>
                  <span style={{ fontWeight: 700, color: cartTotal >= 499 ? "green" : COLORS.charcoal }}>{cartTotal >= 499 ? "FREE 🎉" : "₹49"}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 900, fontSize: 18, marginBottom: 20 }}>
                  <span>Total</span><span>₹{cartTotal + (cartTotal >= 499 ? 0 : 49)}</span>
                </div>
                <button onClick={() => { setCartOpen(false); setPage("checkout"); }} style={{ width: "100%", background: COLORS.accent, color: "#fff", border: "none", borderRadius: 16, padding: "14px", fontWeight: 800, fontSize: 16, cursor: "pointer" }}>
                  Proceed to Checkout →
                </button>
              </div>
            </>
        }
      </div>
    </div>
  );

  // ── CHECKOUT PAGE ────────────────────────────────────────────────
  const CheckoutPage = () => {
    if (orderPlaced) return null;
    const inputStyle = (key) => ({
      width: "100%", padding: "10px 14px", borderRadius: 12,
      border: `1.5px solid ${formErrors[key] ? "#e53e3e" : "#ddd"}`,
      fontSize: 14, fontFamily: "inherit", boxSizing: "border-box"
    });
    return (
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "40px 24px" }}>
        <h1 style={{ fontSize: 28, fontWeight: 900, marginBottom: 4 }}>Checkout</h1>
        <div style={{ display: "flex", gap: 8, marginBottom: 32, flexWrap: "wrap" }}>
          {["Delivery Details", "Payment", "Confirm"].map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: checkoutStep > i ? COLORS.accent : (checkoutStep === i+1 ? COLORS.accent : "#ddd"), color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13 }}>
                {checkoutStep > i + 1 ? "✓" : i+1}
              </div>
              <span style={{ fontSize: 13, fontWeight: 600, color: checkoutStep === i+1 ? COLORS.charcoal : COLORS.warmGray }}>{s}</span>
              {i < 2 && <span style={{ color: "#ddd" }}>›</span>}
            </div>
          ))}
        </div>

        {checkoutStep === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h3 style={{ margin: "0 0 8px", fontWeight: 800 }}>Delivery Details</h3>
            {[["Full name","name","text"],["Email","email","email"],["Phone","phone","tel"],["Address","address","text"],["City","city","text"],["Pincode","pincode","text"]].map(([label, key, type]) => (
              <div key={key}>
                <label style={{ fontSize: 13, fontWeight: 700, display: "block", marginBottom: 5 }}>{label}</label>
                <input type={type} value={form[key]} onChange={e => { setForm(f => ({...f, [key]: e.target.value})); setFormErrors(f => ({...f, [key]: ""})); }}
                  style={inputStyle(key)} />
                {formErrors[key] && <div style={{ color: "#e53e3e", fontSize: 12, marginTop: 4, fontWeight: 600 }}>⚠ {formErrors[key]}</div>}
              </div>
            ))}
            <button onClick={() => { if (validateForm()) setCheckoutStep(2); }}
              style={{ background: COLORS.accent, color: "#fff", border: "none", borderRadius: 16, padding: "14px", fontWeight: 800, fontSize: 15, cursor: "pointer", marginTop: 8 }}>
              Continue to Payment →
            </button>
          </div>
        )}

        {checkoutStep === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h3 style={{ margin: "0 0 8px", fontWeight: 800 }}>Choose Payment Method</h3>
            {[["upi","UPI / PhonePe / GPay","💳"],["cod","Cash on Delivery","💵"],["card","Debit / Credit Card","🏦"]].map(([val, label, icon]) => (
              <label key={val} style={{ display: "flex", alignItems: "center", gap: 12, background: form.payment === val ? "#FFF1EC" : COLORS.lightGray, border: `2px solid ${form.payment === val ? COLORS.accent : "transparent"}`, borderRadius: 14, padding: "16px 18px", cursor: "pointer" }}>
                <input type="radio" value={val} checked={form.payment === val} onChange={e => setForm(f => ({...f, payment: e.target.value}))} style={{ accentColor: COLORS.accent }} />
                <span style={{ fontSize: 22 }}>{icon}</span>
                <span style={{ fontWeight: 700 }}>{label}</span>
              </label>
            ))}
            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              <button onClick={() => setCheckoutStep(1)} style={{ flex: 1, background: COLORS.lightGray, border: "none", borderRadius: 16, padding: "13px", fontWeight: 700, cursor: "pointer" }}>← Back</button>
              <button onClick={() => setCheckoutStep(3)} style={{ flex: 2, background: COLORS.accent, color: "#fff", border: "none", borderRadius: 16, padding: "13px", fontWeight: 800, fontSize: 15, cursor: "pointer" }}>Review Order →</button>
            </div>
          </div>
        )}

        {checkoutStep === 3 && (
          <div>
            <h3 style={{ margin: "0 0 16px", fontWeight: 800 }}>Order Summary</h3>
            {cart.map(item => (
              <div key={item.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #eee" }}>
                <span>{item.emoji} {item.name} × {item.qty}</span>
                <span style={{ fontWeight: 700 }}>₹{item.price * item.qty}</span>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 0", fontWeight: 900, fontSize: 18 }}>
              <span>Total</span><span>₹{cartTotal + (cartTotal >= 499 ? 0 : 49)}</span>
            </div>
            <div style={{ background: COLORS.lightGray, borderRadius: 14, padding: 16, fontSize: 14, marginBottom: 20 }}>
              <div><b>Deliver to:</b> {form.name}, {form.address}, {form.city} - {form.pincode}</div>
              <div><b>Phone:</b> {form.phone}</div>
              <div><b>Payment:</b> {form.payment.toUpperCase()}</div>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => setCheckoutStep(2)} style={{ flex: 1, background: COLORS.lightGray, border: "none", borderRadius: 16, padding: "13px", fontWeight: 700, cursor: "pointer" }}>← Back</button>
              <button onClick={placeOrder} style={{ flex: 2, background: "#2E7D32", color: "#fff", border: "none", borderRadius: 16, padding: "14px", fontWeight: 800, fontSize: 16, cursor: "pointer" }}>Place Order 🎉</button>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ── RENDER ───────────────────────────────────────────────────────
  return (
    <div style={{ fontFamily: "'Nunito', 'Segoe UI', sans-serif", background: COLORS.cream, minHeight: "100vh", color: COLORS.charcoal }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes slideIn { from{transform:translateY(-12px);opacity:0} to{transform:translateY(0);opacity:1} }
        @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }

        /* ── NAV ── */
        .pc-nav {
          background: #fff;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: 0 2px 12px rgba(0,0,0,0.07);
          height: 64px;
          gap: 12px;
        }
        .pc-nav-links {
          display: flex;
          gap: 24px;
          align-items: center;
        }
        .pc-hamburger { display: none; background: none; border: none; font-size: 24px; cursor: pointer; color: #2C2C2C; }
        .pc-mobile-menu {
          display: none;
          position: fixed;
          top: 64px; left: 0; right: 0;
          background: #fff;
          box-shadow: 0 8px 24px rgba(0,0,0,0.12);
          z-index: 99;
          padding: 16px 24px;
          flex-direction: column;
          gap: 4px;
          animation: fadeIn 0.2s ease;
        }
        .pc-mobile-menu.open { display: flex; }
        .pc-mobile-link {
          font-size: 16px; font-weight: 700; padding: 12px 0;
          border-bottom: 1px solid #f0f0f0; cursor: pointer;
          color: #2C2C2C;
        }
        .pc-mobile-link:last-child { border-bottom: none; }

        @media (max-width: 640px) {
          .pc-nav-links { display: none; }
          .pc-hamburger { display: block; }
        }
        @media (min-width: 641px) {
          .pc-mobile-menu { display: none !important; }
        }
      `}</style>

      {/* Nav */}
      <nav className="pc-nav">
        <div onClick={() => navTo("home")} style={{ cursor: "pointer", flexShrink: 0 }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: COLORS.accent, letterSpacing: -0.5 }}>🎨 PaintCraft</div>
          <span style={{ fontSize: 11, color: COLORS.warmGray, fontWeight: 600, letterSpacing: 2, display: "block", marginTop: -2 }}>PLASTER PAINTING KITS</span>
        </div>

        {/* Desktop nav */}
        <div className="pc-nav-links">
          {[["home","Home"],["shop","Shop"],["about","About"],["contact","Contact"]].map(([p, label]) => (
            <span key={p} onClick={() => navTo(p)} style={{ fontSize: 15, fontWeight: 600, color: page === p ? COLORS.accent : COLORS.charcoal, cursor: "pointer", padding: "4px 0", borderBottom: `2px solid ${page === p ? COLORS.accent : "transparent"}`, transition: "all .15s" }}>{label}</span>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button onClick={() => setCartOpen(true)} style={{ background: COLORS.accent, color: "#fff", border: "none", borderRadius: 20, padding: "8px 18px", fontWeight: 700, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
            🛒 Cart {cartCount > 0 && <span style={{ background: COLORS.sunYellow, color: COLORS.charcoal, borderRadius: "50%", width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800 }}>{cartCount}</span>}
          </button>
          <button className="pc-hamburger" onClick={() => setMenuOpen(o => !o)}>☰</button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`pc-mobile-menu${menuOpen ? " open" : ""}`}>
        {[["home","🏠 Home"],["shop","🛍️ Shop"],["about","ℹ️ About"],["contact","📞 Contact"]].map(([p, label]) => (
          <div key={p} className="pc-mobile-link" onClick={() => navTo(p)}>{label}</div>
        ))}
      </div>

      {/* Pages */}
      {page === "home" && <HomePage />}
      {page === "shop" && <ShopPage />}
      {page === "about" && <AboutPage />}
      {page === "contact" && <ContactPage />}
      {page === "checkout" && <CheckoutPage />}

      {/* Cart Drawer */}
      {cartOpen && <CartDrawer />}

      {/* Toast */}
      {toastMsg && (
        <div style={{ position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)", background: COLORS.charcoal, color: "#fff", padding: "12px 24px", borderRadius: 20, fontWeight: 700, fontSize: 14, zIndex: 999, animation: "slideIn .2s ease", whiteSpace: "nowrap" }}>
          {toastMsg}
        </div>
      )}

      {/* Footer */}
      <footer style={{ background: COLORS.charcoal, color: "#aaa", padding: "40px 24px", marginTop: 40 }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 32 }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 900, color: "#fff", marginBottom: 8 }}>🎨 {SELLER.name}</div>
            <div style={{ fontSize: 13, lineHeight: 1.7 }}>{SELLER.tagline}</div>
            <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
              <a href={SELLER.instagram} target="_blank" rel="noopener noreferrer" style={{ background: "#e1306c", color: "#fff", borderRadius: 8, padding: "6px 12px", fontSize: 12, fontWeight: 700, textDecoration: "none" }}>📸 Instagram</a>
              <a href={SELLER.telegram} target="_blank" rel="noopener noreferrer" style={{ background: "#0088cc", color: "#fff", borderRadius: 8, padding: "6px 12px", fontSize: 12, fontWeight: 700, textDecoration: "none" }}>✈️ Telegram</a>
            </div>
          </div>
          {[["Quick Links",[["Home","home"],["Shop","shop"],["About","about"],["Contact","contact"]]],["Help",[["FAQ","contact"],["Returns","contact"],["Bulk Orders","contact"],["Track Order","contact"]]]].map(([title, links]) => (
            <div key={title}>
              <div style={{ color: "#fff", fontWeight: 800, marginBottom: 12 }}>{title}</div>
              {links.map(([label, p]) => (
                <div key={label} onClick={() => setPage(p)} style={{ fontSize: 13, marginBottom: 8, cursor: "pointer", color: "#aaa" }}>{label}</div>
              ))}
            </div>
          ))}
          <div>
            <div style={{ color: "#fff", fontWeight: 800, marginBottom: 12 }}>Contact</div>
            <div style={{ fontSize: 13, lineHeight: 2 }}>
              {SELLER.email}<br />{SELLER.phone}<br />{SELLER.city}
            </div>
          </div>
        </div>
        <div style={{ textAlign: "center", marginTop: 32, fontSize: 12, color: "#666" }}>© 2026 {SELLER.name}. All rights reserved.</div>
      </footer>
    </div>
  );
}
