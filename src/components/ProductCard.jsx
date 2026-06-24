import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { theme, badgeColors, formatPrice, toRupees } from '../lib/theme'
import toast from 'react-hot-toast'

export default function ProductCard({ product: p }) {
  const { addToCart, wishlist, toggleWishlist } = useCart()

  const handleAdd = (e) => {
    e.preventDefault()
    addToCart(p)
    toast.success(`${p.name} added to cart!`, { icon: '🎨' })
  }

  return (
    <Link to={`/product/${p.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div style={{
        background: theme.white, borderRadius: 20, overflow: 'hidden',
        boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
        transition: 'transform .15s, box-shadow .15s',
        cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column',
      }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(0,0,0,0.13)' }}
        onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 2px 16px rgba(0,0,0,0.07)' }}
      >
        {/* Thumbnail */}
        <div style={{ background: theme.lightGray, padding: '28px 20px', textAlign: 'center', fontSize: 64, position: 'relative' }}>
          {p.emoji}
          {p.badge && (
            <span style={{
              position: 'absolute', top: 12, left: 12,
              background: badgeColors[p.badge]?.bg || theme.sun,
              color: badgeColors[p.badge]?.text || theme.charcoal,
              fontSize: 11, fontWeight: 800, padding: '3px 10px', borderRadius: 12,
            }}>{p.badge}</span>
          )}
          <button onClick={e => { e.preventDefault(); toggleWishlist(p.id) }} style={{
            position: 'absolute', top: 10, right: 12, background: 'none',
            border: 'none', fontSize: 20, cursor: 'pointer',
            color: wishlist.includes(p.id) ? theme.rose : theme.gray,
          }}>
            {wishlist.includes(p.id) ? '❤️' : '🤍'}
          </button>
        </div>

        {/* Info */}
        <div style={{ padding: '16px 18px 20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: theme.accent, letterSpacing: 2, marginBottom: 4 }}>
            {p.category.toUpperCase()} · Age {p.age}
          </div>
          <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 6 }}>{p.name}</div>
          <div style={{ fontSize: 13, color: theme.gray, marginBottom: 10, lineHeight: 1.5, flex: 1 }}>
            {p.description}
          </div>

          {/* Tags */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
            {[`${p.pieces} figures`, `${p.colors} colours`, p.difficulty].map(tag => (
              <span key={tag} style={{ background: theme.lightGray, fontSize: 11, padding: '3px 9px', borderRadius: 10, fontWeight: 600 }}>{tag}</span>
            ))}
          </div>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
            <span style={{ color: theme.sun }}>★</span>
            <span style={{ fontWeight: 700, fontSize: 14 }}>{p.rating}</span>
            <span style={{ color: theme.gray, fontSize: 13 }}>({p.review_count})</span>
          </div>

          {/* Price + Add */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ fontWeight: 900, fontSize: 20 }}>{formatPrice(p.price)}</span>
              {p.original_price && (
                <span style={{ fontSize: 13, color: theme.gray, textDecoration: 'line-through', marginLeft: 8 }}>
                  {formatPrice(p.original_price)}
                </span>
              )}
            </div>
            <button onClick={handleAdd} style={{
              background: theme.accent, color: '#fff', border: 'none',
              borderRadius: 16, padding: '8px 16px', fontWeight: 700,
              fontSize: 13, cursor: 'pointer',
            }}>
              + Add
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
