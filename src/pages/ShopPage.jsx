import { useState } from 'react'
import { theme } from '../lib/theme'
import { useProducts } from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'

const CATEGORIES = ['All', 'Animals', 'Fantasy', 'Dinosaurs', 'Ocean', 'Space', 'Vehicles']

export default function ShopPage() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const { products, loading } = useProducts(category)

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.description?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px' }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, color: theme.accent, textTransform: 'uppercase', marginBottom: 6 }}>All Kits</div>
      <h1 style={{ fontSize: 34, fontWeight: 900, margin: '0 0 6px' }}>Find the Perfect Kit</h1>
      <p style={{ color: theme.gray, marginBottom: 32 }}>Safe, mess-friendly & made for little hands. Every kit ships with brush, paints & stand.</p>

      {/* Search + filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 28, flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search kits..."
          style={{
            flex: 1, minWidth: 200, padding: '10px 18px', borderRadius: 20,
            border: '1.5px solid #ddd', fontSize: 14, outline: 'none', fontFamily: 'inherit',
          }}
        />
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)} style={{
              background: category === cat ? theme.accent : theme.white,
              color: category === cat ? '#fff' : theme.charcoal,
              border: `1.5px solid ${category === cat ? theme.accent : '#ddd'}`,
              borderRadius: 16, padding: '7px 16px', fontWeight: 600,
              fontSize: 13, cursor: 'pointer', transition: 'all .15s',
            }}>{cat}</button>
          ))}
        </div>
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: 20 }}>
          {Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 80, color: theme.gray }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
          <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>No kits found</div>
          <div>Try a different search or category.</div>
          <button onClick={() => { setSearch(''); setCategory('All') }} style={{ marginTop: 20, background: theme.accent, color: '#fff', border: 'none', borderRadius: 16, padding: '10px 20px', fontWeight: 700, cursor: 'pointer' }}>
            Clear filters
          </button>
        </div>
      ) : (
        <>
          <div style={{ color: theme.gray, fontSize: 13, marginBottom: 20 }}>{filtered.length} kit{filtered.length !== 1 ? 's' : ''} found</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: 20 }}>
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </>
      )}
    </div>
  )
}

function SkeletonCard() {
  return (
    <div style={{ background: '#fff', borderRadius: 20, overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.07)' }}>
      <div style={{ height: 140, background: '#f0f0f0', animation: 'pulse 1.5s infinite' }} />
      <div style={{ padding: 18 }}>
        {[70, 55, 90, 55].map((w, i) => (
          <div key={i} style={{ height: 12, width: `${w}%`, background: '#f0f0f0', borderRadius: 6, marginBottom: 12, animation: 'pulse 1.5s infinite' }} />
        ))}
      </div>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}`}</style>
    </div>
  )
}
