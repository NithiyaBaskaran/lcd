import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { useProduct } from '../hooks/useProducts'
import { useCart } from '../context/CartContext'
import { theme, formatPrice, badgeColors } from '../lib/theme'
import { supabase } from '../lib/supabase'
import toast from 'react-hot-toast'

export default function ProductPage() {
  const { id } = useParams()
  const { product: p, reviews, loading } = useProduct(id)
  const { addToCart, wishlist, toggleWishlist } = useCart()
  const [qty, setQty] = useState(1)
  const [reviewForm, setReviewForm] = useState({ name: '', city: '', stars: 5, body: '' })
  const [submitting, setSubmitting] = useState(false)

  if (loading) return <div style={{ textAlign: 'center', padding: 80, color: theme.gray }}>Loading…</div>
  if (!p) return <div style={{ textAlign: 'center', padding: 80 }}><div style={{ fontSize: 48 }}>😕</div><br />Product not found. <Link to="/shop">Back to shop</Link></div>

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(p)
    toast.success(`${qty}× ${p.name} added!`, { icon: '🎨' })
  }

  const handleReview = async (e) => {
    e.preventDefault()
    if (!reviewForm.name || !reviewForm.body) return
    setSubmitting(true)
    const { error } = await supabase.from('reviews').insert({ product_id: p.id, ...reviewForm })
    if (error) toast.error('Failed to submit review')
    else { toast.success('Review submitted! 🎉'); setReviewForm({ name: '', city: '', stars: 5, body: '' }) }
    setSubmitting(false)
  }

  const discount = p.original_price ? Math.round((1 - p.price / p.original_price) * 100) : 0

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '48px 24px' }}>
      {/* Breadcrumb */}
      <div style={{ fontSize: 13, color: theme.gray, marginBottom: 28 }}>
        <Link to="/" style={{ color: theme.gray }}>Home</Link> › <Link to="/shop" style={{ color: theme.gray }}>Shop</Link> › {p.name}
      </div>

      {/* Product layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, marginBottom: 64 }}>
        {/* Left: image */}
        <div style={{ background: theme.lightGray, borderRadius: 24, padding: 48, textAlign: 'center', fontSize: 120, position: 'relative' }}>
          {p.emoji}
          {p.badge && (
            <span style={{ position: 'absolute', top: 20, left: 20, background: badgeColors[p.badge]?.bg, color: badgeColors[p.badge]?.text, fontSize: 13, fontWeight: 800, padding: '4px 14px', borderRadius: 14 }}>
              {p.badge}
            </span>
          )}
          {discount > 0 && (
            <span style={{ position: 'absolute', top: 20, right: 20, background: theme.accent, color: '#fff', fontSize: 13, fontWeight: 800, padding: '4px 12px', borderRadius: 14 }}>
              -{discount}%
            </span>
          )}
        </div>

        {/* Right: details */}
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: theme.accent, letterSpacing: 3, marginBottom: 8 }}>{p.category.toUpperCase()}</div>
          <h1 style={{ fontSize: 30, fontWeight: 900, margin: '0 0 12px', lineHeight: 1.2 }}>{p.name}</h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <span style={{ color: theme.sun, fontSize: 18 }}>{'★'.repeat(Math.floor(p.rating))}</span>
            <span style={{ fontWeight: 700 }}>{p.rating}</span>
            <span style={{ color: theme.gray, fontSize: 14 }}>({p.review_count} reviews)</span>
          </div>

          <p style={{ color: theme.gray, fontSize: 15, lineHeight: 1.7, marginBottom: 20 }}>{p.description}</p>

          {/* Specs */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
            {[['🧩', 'Figures', `${p.pieces} pieces`], ['🎨', 'Colours', `${p.colors} shades`], ['👶', 'Age', `${p.age} years`], ['⚡', 'Difficulty', p.difficulty]].map(([icon, label, val]) => (
              <div key={label} style={{ background: theme.lightGray, borderRadius: 12, padding: '10px 14px' }}>
                <div style={{ fontSize: 18, marginBottom: 2 }}>{icon}</div>
                <div style={{ fontSize: 11, color: theme.gray, fontWeight: 600 }}>{label}</div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{val}</div>
              </div>
            ))}
          </div>

          {/* Price */}
          <div style={{ marginBottom: 24 }}>
            <span style={{ fontSize: 36, fontWeight: 900 }}>{formatPrice(p.price)}</span>
            {p.original_price && <span style={{ fontSize: 18, color: theme.gray, textDecoration: 'line-through', marginLeft: 12 }}>{formatPrice(p.original_price)}</span>}
            {discount > 0 && <span style={{ marginLeft: 10, color: theme.green, fontWeight: 700, fontSize: 15 }}>Save {discount}%</span>}
          </div>

          {/* Qty + Add */}
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid #ddd', borderRadius: 16, overflow: 'hidden' }}>
              <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ padding: '10px 16px', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 18 }}>−</button>
              <span style={{ padding: '0 12px', fontWeight: 700, fontSize: 16 }}>{qty}</span>
              <button onClick={() => setQty(q => q + 1)} style={{ padding: '10px 16px', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 18 }}>+</button>
            </div>
            <button onClick={handleAdd} style={{ flex: 1, background: theme.accent, color: '#fff', border: 'none', borderRadius: 16, padding: '13px 24px', fontWeight: 800, fontSize: 16, cursor: 'pointer' }}>
              Add to Cart 🛒
            </button>
            <button onClick={() => toggleWishlist(p.id)} style={{ width: 48, height: 48, borderRadius: 16, border: '1.5px solid #ddd', background: theme.white, fontSize: 22, cursor: 'pointer' }}>
              {wishlist.includes(p.id) ? '❤️' : '🤍'}
            </button>
          </div>

          <div style={{ fontSize: 13, color: theme.gray }}>
            🚚 Free delivery on orders above ₹499 &nbsp;·&nbsp; 🔄 Easy 7-day returns
          </div>
        </div>
      </div>

      {/* Reviews section */}
      <div style={{ borderTop: '1px solid #eee', paddingTop: 48 }}>
        <h2 style={{ fontSize: 24, fontWeight: 900, marginBottom: 32 }}>Customer Reviews ({reviews.length})</h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          {/* Existing reviews */}
          <div>
            {reviews.length === 0
              ? <div style={{ color: theme.gray, fontStyle: 'italic' }}>No reviews yet — be the first!</div>
              : reviews.map(r => (
                  <div key={r.id} style={{ background: theme.lightGray, borderRadius: 16, padding: 20, marginBottom: 16 }}>
                    <div style={{ color: theme.sun, marginBottom: 8 }}>{'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}</div>
                    <p style={{ margin: '0 0 12px', fontSize: 14, lineHeight: 1.6, fontStyle: 'italic' }}>"{r.body}"</p>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>{r.name} · {r.city}</div>
                  </div>
                ))
            }
          </div>

          {/* Write review */}
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>Leave a Review</h3>
            <form onSubmit={handleReview} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[['Your name', 'name', 'text'], ['Your city', 'city', 'text']].map(([label, key, type]) => (
                <div key={key}>
                  <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 5 }}>{label}</label>
                  <input type={type} value={reviewForm[key]} onChange={e => setReviewForm(f => ({ ...f, [key]: e.target.value }))}
                    required style={{ width: '100%', padding: '10px 14px', borderRadius: 12, border: '1.5px solid #ddd', fontSize: 14, fontFamily: 'inherit', boxSizing: 'border-box' }} />
                </div>
              ))}
              <div>
                <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 5 }}>Rating</label>
                <div style={{ display: 'flex', gap: 6 }}>
                  {[1, 2, 3, 4, 5].map(n => (
                    <button type="button" key={n} onClick={() => setReviewForm(f => ({ ...f, stars: n }))}
                      style={{ fontSize: 24, background: 'none', border: 'none', cursor: 'pointer', opacity: reviewForm.stars >= n ? 1 : 0.3 }}>★</button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 5 }}>Your review</label>
                <textarea rows={4} value={reviewForm.body} onChange={e => setReviewForm(f => ({ ...f, body: e.target.value }))}
                  required style={{ width: '100%', padding: '10px 14px', borderRadius: 12, border: '1.5px solid #ddd', fontSize: 14, fontFamily: 'inherit', resize: 'vertical', boxSizing: 'border-box' }} />
              </div>
              <button type="submit" disabled={submitting} style={{ background: theme.accent, color: '#fff', border: 'none', borderRadius: 14, padding: '12px', fontWeight: 800, fontSize: 15, cursor: submitting ? 'not-allowed' : 'pointer', opacity: submitting ? 0.7 : 1 }}>
                {submitting ? 'Submitting…' : 'Submit Review'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
