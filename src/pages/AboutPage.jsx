import { Link } from 'react-router-dom'
import { theme } from '../lib/theme'

export default function AboutPage() {
  return (
    <div style={{ maxWidth: 820, margin: '0 auto', padding: '64px 24px' }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, color: theme.accent, textTransform: 'uppercase', marginBottom: 10 }}>Our Story</div>
      <h1 style={{ fontSize: 38, fontWeight: 900, margin: '0 0 20px', lineHeight: 1.15 }}>We Make Art Kits<br />Kids Actually Finish</h1>
      <p style={{ fontSize: 16, color: theme.gray, lineHeight: 1.8, marginBottom: 32 }}>
        PaintCraft started in a Chennai garage in 2022 — a mum tired of half-finished craft kits collecting dust. Our plaster figures come pre-cast and dry fast, so every child walks away with a real piece of art they made themselves. No mess, no stress, and 100% washable paints.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 48 }}>
        {[
          ['🧪', '100% safe', 'All paints are EN-71 certified & washable from clothes, carpets, and curious hands.'],
          ['♻️', 'Eco plaster', 'Sourced from sustainable gypsum deposits in Rajasthan. Biodegradable packaging.'],
          ['📦', 'All-in-one', 'Every kit includes the figure, paints, brush & a display stand — nothing extra needed.'],
          ['🎓', 'Skill-building', 'Develops fine motor skills, colour recognition, and creative confidence in kids age 3+.'],
          ['🏭', 'Made in India', 'Designed and manufactured in Chennai with quality checked at every batch.'],
          ['🌱', 'No harmful chemicals', 'Zero lead, zero solvents, zero worries. Tested in NABL-accredited labs.'],
        ].map(([icon, title, desc]) => (
          <div key={title} style={{ background: theme.lightGray, borderRadius: 16, padding: '20px 18px' }}>
            <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
            <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 6 }}>{title}</div>
            <div style={{ color: theme.gray, fontSize: 14, lineHeight: 1.55 }}>{desc}</div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div style={{ background: theme.accent, borderRadius: 24, padding: '36px 32px', display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 24, marginBottom: 48 }}>
        {[['10,000+', 'Happy families'], ['50+', 'Kit designs'], ['4.8★', 'Avg. rating'], ['2022', 'Founded']].map(([num, label]) => (
          <div key={label} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 32, fontWeight: 900, color: '#fff' }}>{num}</div>
            <div style={{ color: 'rgba(255,255,255,.75)', fontSize: 14, marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>

      <Link to="/shop" style={{
        background: theme.accent, color: '#fff', borderRadius: 24,
        padding: '14px 32px', fontWeight: 800, fontSize: 16,
        textDecoration: 'none', display: 'inline-block',
      }}>Browse All Kits →</Link>
    </div>
  )
}
