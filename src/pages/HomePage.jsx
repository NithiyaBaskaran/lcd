import { Link } from 'react-router-dom'
import { theme, formatPrice } from '../lib/theme'
import { useProducts, useReviews } from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'

export default function HomePage() {
  const { products: featured } = useProducts()
  const reviews = useReviews()
  const highlights = featured.filter(p => p.badge).slice(0, 4)

  return (
    <div>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #FFF1E6 0%, #FDE9D3 60%, #F9D5BF 100%)',
        padding: '72px 24px 56px', textAlign: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: 20, left: '8%', fontSize: 36, opacity: 0.2 }}>🦁</div>
        <div style={{ position: 'absolute', top: 40, right: '10%', fontSize: 32, opacity: 0.2 }}>🐉</div>
        <div style={{ position: 'absolute', bottom: 20, left: '15%', fontSize: 28, opacity: 0.18 }}>🚀</div>
        <div style={{ position: 'absolute', bottom: 24, right: '8%', fontSize: 34, opacity: 0.18 }}>🦕</div>

        <div style={{ fontSize: 72, marginBottom: 12, display: 'inline-block', animation: 'float 3s ease-in-out infinite' }}>🎨</div>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 4, color: theme.accent, textTransform: 'uppercase', marginBottom: 14 }}>India's #1 Plaster Painting Kit</div>
        <h1 style={{ fontSize: 44, fontWeight: 900, margin: '0 0 18px', lineHeight: 1.1, color: theme.charcoal }}>
          Paint. Dry. Display.<br /><span style={{ color: theme.accent }}>Repeat the Joy.</span>
        </h1>
        <p style={{ fontSize: 17, color: theme.gray, maxWidth: 480, margin: '0 auto 36px', lineHeight: 1.65 }}>
          Pre-cast plaster figures your child paints with safe, washable colours — then keeps forever as their own artwork.
        </p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/shop" style={{
            background: theme.accent, color: '#fff', borderRadius: 24,
            padding: '14px 32px', fontWeight: 800, fontSize: 16, textDecoration: 'none',
          }}>Shop All Kits →</Link>
          <Link to="/about" style={{
            background: 'transparent', color: theme.accent, border: `2px solid ${theme.accent}`,
            borderRadius: 24, padding: '13px 28px', fontWeight: 700, fontSize: 16, textDecoration: 'none',
          }}>How It Works</Link>
        </div>
      </section>

      {/* Trust bar */}
      <div style={{ background: theme.charcoal, padding: '14px 24px', display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap' }}>
        {[['🚚', 'Free delivery above ₹499'], ['🎨', 'Safe & washable paints'], ['♻️', 'Eco-friendly plaster'], ['⭐', '10,000+ happy families']].map(([icon, text]) => (
          <span key={text} style={{ color: '#fff', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
            {icon} {text}
          </span>
        ))}
      </div>

      {/* Featured products */}
      <section style={{ padding: '64px 24px 24px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, color: theme.accent, textTransform: 'uppercase', marginBottom: 8 }}>Top Picks</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32 }}>
          <h2 style={{ fontSize: 30, fontWeight: 900, margin: 0 }}>Kids Can't Stop Painting These</h2>
          <Link to="/shop" style={{ color: theme.accent, fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>View all →</Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: 20 }}>
          {highlights.length > 0
            ? highlights.map(p => <ProductCard key={p.id} product={p} />)
            : Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />)
          }
        </div>
      </section>

      {/* How it works */}
      <section style={{ background: theme.lightGray, padding: '64px 24px', textAlign: 'center', marginTop: 48 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, color: theme.accent, textTransform: 'uppercase', marginBottom: 8 }}>Simple process</div>
        <h2 style={{ fontSize: 28, fontWeight: 900, marginBottom: 44 }}>3 Steps to Pure Fun</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, flexWrap: 'wrap', maxWidth: 820, margin: '0 auto' }}>
          {[
            ['📦', 'Unbox', 'Open your kit — plaster figure, paints & brush all inside. No prep needed.'],
            ['🎨', 'Paint', 'Brush on colours. Mix, blend, get creative — there are no wrong answers.'],
            ['✨', 'Display', 'Let it dry in 20 minutes and show off your one-of-a-kind art to everyone.'],
          ].map(([icon, title, desc]) => (
            <div key={title} style={{ background: theme.white, borderRadius: 20, padding: '28px 24px', width: 220, boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize: 40, marginBottom: 14 }}>{icon}</div>
              <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 10 }}>{title}</div>
              <div style={{ color: theme.gray, fontSize: 14, lineHeight: 1.6 }}>{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section style={{ padding: '64px 24px', maxWidth: 960, margin: '0 auto' }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, color: theme.accent, textTransform: 'uppercase', marginBottom: 8, textAlign: 'center' }}>Reviews</div>
        <h2 style={{ fontSize: 28, fontWeight: 900, textAlign: 'center', marginBottom: 40 }}>What Parents Are Saying</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 20 }}>
          {(reviews.length > 0 ? reviews : defaultReviews).map((r, i) => (
            <div key={i} style={{ background: theme.white, borderRadius: 16, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <div style={{ color: theme.sun, fontSize: 18, marginBottom: 10 }}>{'★'.repeat(r.stars)}</div>
              <p style={{ fontSize: 14, color: theme.charcoal, lineHeight: 1.65, margin: '0 0 16px', fontStyle: 'italic' }}>"{r.body}"</p>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{r.name} · {r.city}</div>
              {r.products?.name && <div style={{ fontSize: 12, color: theme.gray, marginTop: 2 }}>{r.products.name}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* CTA banner */}
      <section style={{ background: theme.accent, padding: '56px 24px', textAlign: 'center' }}>
        <h2 style={{ color: '#fff', fontSize: 28, fontWeight: 900, margin: '0 0 12px' }}>First kit? Get 15% off 🎉</h2>
        <p style={{ color: 'rgba(255,255,255,.8)', margin: '0 0 28px', fontSize: 15 }}>Use code FIRSTPAINT at checkout.</p>
        <Link to="/shop" style={{
          background: '#fff', color: theme.accent, borderRadius: 24,
          padding: '14px 32px', fontWeight: 800, fontSize: 16, textDecoration: 'none',
        }}>Browse Kits →</Link>
      </section>

      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
      `}</style>
    </div>
  )
}

const defaultReviews = [
  { name: 'Priya S.', city: 'Chennai', stars: 5, body: "My 5-year-old painted the safari set in one afternoon and hasn't stopped talking about it. The plaster is thick and quality paint holds well." },
  { name: 'Rahul M.', city: 'Mumbai', stars: 5, body: "Ordered the Space pack for my son's birthday. The glow-in-dark feature blew his mind! Fast delivery too." },
  { name: 'Ananya K.', city: 'Bangalore', stars: 5, body: "The Fairy Castle is gorgeous. My daughter repainted it three times — each version is different and beautiful." },
]

function SkeletonCard() {
  return (
    <div style={{ background: theme.white, borderRadius: 20, overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.07)' }}>
      <div style={{ background: theme.lightGray, height: 140, animation: 'pulse 1.5s infinite' }} />
      <div style={{ padding: 18 }}>
        {[80, 60, 100, 60].map((w, i) => (
          <div key={i} style={{ height: 12, width: `${w}%`, background: theme.lightGray, borderRadius: 6, marginBottom: 12, animation: 'pulse 1.5s infinite' }} />
        ))}
      </div>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}`}</style>
    </div>
  )
}
