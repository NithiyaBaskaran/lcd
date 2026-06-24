import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export function useProducts(category = 'All') {
  const [products, setProducts] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)

  useEffect(() => {
    setLoading(true)
    let query = supabase.from('products').select('*').order('created_at')
    if (category !== 'All') query = query.eq('category', category)

    query.then(({ data, error }) => {
      if (error) setError(error.message)
      else setProducts(data || [])
      setLoading(false)
    })
  }, [category])

  return { products, loading, error }
}

export function useProduct(id) {
  const [product, setProduct]   = useState(null)
  const [reviews, setReviews]   = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    Promise.all([
      supabase.from('products').select('*').eq('id', id).single(),
      supabase.from('reviews').select('*').eq('product_id', id).order('created_at', { ascending: false }),
    ]).then(([{ data: p, error: e1 }, { data: r }]) => {
      if (e1) setError(e1.message)
      else { setProduct(p); setReviews(r || []) }
      setLoading(false)
    })
  }, [id])

  return { product, reviews, loading, error }
}

export function useReviews() {
  const [reviews, setReviews] = useState([])
  useEffect(() => {
    supabase.from('reviews').select('*, products(name)').order('created_at', { ascending: false }).limit(6)
      .then(({ data }) => setReviews(data || []))
  }, [])
  return reviews
}
