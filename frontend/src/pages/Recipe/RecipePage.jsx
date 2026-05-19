// src/pages/Recipe/RecipePage.jsx
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Clock, Users, Flame, Shield, Star, ThumbsUp, Bookmark } from 'lucide-react'
import { getRecipeById, toggleLike, addReview } from '../../services/recipeService'
import { useAuth } from '../../context/AuthContext'

const RecipePage = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' })
  const [submitting, setSubmitting] = useState(false)
  const [reviewError, setReviewError] = useState('')

  useEffect(() => {
    getRecipeById(id)
      .then(res => setRecipe(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [id])

  const handleLike = async () => {
    if (!user) return
    try {
      const { data } = await toggleLike(id)
      setRecipe(r => ({ ...r, likes: Array(data.likes).fill('x') }))
    } catch {}
  }

  const handleReview = async (e) => {
    e.preventDefault()
    if (!reviewForm.comment.trim()) { setReviewError('Please write a comment.'); return }
    setSubmitting(true); setReviewError('')
    try {
      const { data } = await addReview(id, reviewForm)
      setRecipe(r => ({ ...r, reviews: [...(r.reviews || []), data] }))
      setReviewForm({ rating: 5, comment: '' })
    } catch (err) {
      setReviewError(err.response?.data?.message || 'Could not submit review.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return (
    <div style={{ maxWidth: 800, margin: '3rem auto', padding: '0 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {[80, 200, 120, 160].map((h, i) => <div key={i} className="shimmer" style={{ height: h }} />)}
    </div>
  )

  if (!recipe) return (
    <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
      <p style={{ color: 'var(--muted)' }}>Recipe not found.</p>
      <Link to="/community" style={{ color: 'var(--orange)', fontWeight: 600, marginTop: '1rem', display: 'inline-block' }}>Back to Community</Link>
    </div>
  )

  const avgRating = recipe.reviews?.length
    ? (recipe.reviews.reduce((s, r) => s + r.rating, 0) / recipe.reviews.length).toFixed(1)
    : null

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '2rem 1.5rem 4rem' }}>
      {/* Back */}
      <Link to="/community" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--muted)', textDecoration: 'none', fontSize: '0.82rem', fontWeight: 600, marginBottom: '1.5rem' }}>
        <ArrowLeft size={14} /> Back to Community
      </Link>

      {/* Header card */}
      <div style={{ background: '#fff', borderRadius: 20, border: '1px solid var(--border)', boxShadow: 'var(--shadow-lg)', padding: '2rem', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.2 }}>{recipe.name}</h1>
            {recipe.author?.name && (
              <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: 6 }}>
                by <span style={{ fontWeight: 600, color: 'var(--dark)' }}>{recipe.author.name}</span>
                {avgRating && (
                  <span style={{ marginLeft: 10, display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                    <Star size={12} fill="var(--orange)" color="var(--orange)" /> {avgRating} ({recipe.reviews.length})
                  </span>
                )}
              </p>
            )}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={handleLike} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0.55rem 1rem', borderRadius: 9, border: '1.5px solid var(--border-mid)', background: 'transparent', color: 'var(--muted)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', fontFamily: 'Poppins, sans-serif' }}>
              <ThumbsUp size={14} /> {recipe.likes?.length || 0}
            </button>
            <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0.55rem 1rem', borderRadius: 9, border: 'none', background: 'var(--orange)', color: '#fff', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', fontFamily: 'Poppins, sans-serif', boxShadow: '0 3px 14px rgba(232,98,42,.28)' }}>
              <Bookmark size={14} /> Save
            </button>
          </div>
        </div>

        {/* Tags row */}
        <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          {recipe.difficulty && <span style={{ background: recipe.difficulty === 'Easy' ? 'var(--green-light)' : 'var(--orange-light)', color: recipe.difficulty === 'Easy' ? 'var(--green)' : 'var(--orange)', padding: '0.25rem 0.7rem', borderRadius: 7, fontSize: '0.72rem', fontWeight: 700 }}>{recipe.difficulty}</span>}
          {recipe.tags?.map(t => <span key={t} style={{ background: 'var(--stone)', color: 'var(--mid)', padding: '0.25rem 0.7rem', borderRadius: 7, fontSize: '0.72rem', fontWeight: 700 }}>{t}</span>)}
        </div>

        {/* Nutrition grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.65rem', marginBottom: '1.5rem' }}>
          {[
            { icon: Flame, label: 'Calories', value: recipe.calories + ' kcal', col: 'var(--orange)' },
            { icon: Users, label: 'Servings', value: recipe.servings || 2, col: 'var(--muted)' },
            { icon: Clock, label: 'Prep Time', value: recipe.prepTime || '—', col: 'var(--muted)' },
            { icon: Shield, label: 'Protein', value: (recipe.protein || 0) + 'g', col: 'var(--green)' },
          ].map(({ icon: Icon, label, value, col }) => (
            <div key={label} style={{ background: 'var(--cream)', borderRadius: 12, padding: '0.85rem', textAlign: 'center' }}>
              <Icon size={16} color={col} style={{ marginBottom: 6 }} />
              <div style={{ fontSize: '0.95rem', fontWeight: 800 }}>{value}</div>
              <div style={{ fontSize: '0.65rem', color: 'var(--muted)' }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Allergens warning */}
        {recipe.allergens?.length > 0 && (
          <div style={{ background: '#FEF2F2', borderRadius: 11, padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Shield size={15} color="#991B1B" />
            <span style={{ fontSize: '0.82rem', color: '#991B1B', fontWeight: 600 }}>
              Contains allergens: {recipe.allergens.join(', ')}
            </span>
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
        {/* Ingredients */}
        <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--border)', boxShadow: 'var(--shadow)', padding: '1.5rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>Ingredients</h2>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {(recipe.ingredients || []).map((ing, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: '0.85rem', color: 'var(--mid)' }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--orange)', flexShrink: 0 }} />
                {ing}
              </li>
            ))}
          </ul>
        </div>

        {/* Steps */}
        <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--border)', boxShadow: 'var(--shadow)', padding: '1.5rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>Preparation</h2>
          <ol style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {(recipe.steps || []).map((step, i) => (
              <li key={i} style={{ display: 'flex', gap: 12 }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--orange-light)', color: 'var(--orange)', fontWeight: 800, fontSize: '0.72rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>{i + 1}</div>
                <p style={{ fontSize: '0.84rem', color: 'var(--mid)', lineHeight: 1.7 }}>{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Reviews */}
      <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--border)', boxShadow: 'var(--shadow)', padding: '1.5rem' }}>
        <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1.25rem' }}>Reviews {recipe.reviews?.length > 0 && <span style={{ color: 'var(--faint)', fontWeight: 500 }}>({recipe.reviews.length})</span>}</h2>

        {/* Existing reviews */}
        {(recipe.reviews || []).map((rev, i) => (
          <div key={i} style={{ paddingBottom: '1rem', marginBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 6 }}>
              <div style={{ width: 32, height: 32, borderRadius: 9, background: 'var(--orange-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: 'var(--orange)' }}>
                {rev.user?.name?.[0] || 'U'}
              </div>
              <div>
                <div style={{ fontSize: '0.83rem', fontWeight: 700 }}>{rev.user?.name || 'User'}</div>
                <div style={{ display: 'flex', gap: 2 }}>
                  {Array(5).fill(0).map((_, si) => (
                    <Star key={si} size={11} color="var(--orange)" fill={si < rev.rating ? 'var(--orange)' : 'none'} />
                  ))}
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.6 }}>{rev.comment}</p>
          </div>
        ))}

        {!recipe.reviews?.length && (
          <p style={{ fontSize: '0.84rem', color: 'var(--faint)', marginBottom: '1.25rem' }}>No reviews yet. Be the first to review.</p>
        )}

        {/* Add review form — only for logged-in users */}
        {user ? (
          <form onSubmit={handleReview}>
            <p style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8 }}>Your Rating</p>
            <div style={{ display: 'flex', gap: 6, marginBottom: '0.85rem' }}>
              {[1, 2, 3, 4, 5].map(n => (
                <button key={n} type="button" onClick={() => setReviewForm(f => ({ ...f, rating: n }))}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2 }}>
                  <Star size={20} color="var(--orange)" fill={n <= reviewForm.rating ? 'var(--orange)' : 'none'} />
                </button>
              ))}
            </div>
            <textarea
              rows={3}
              placeholder="Share your experience with this recipe..."
              value={reviewForm.comment}
              onChange={e => setReviewForm(f => ({ ...f, comment: e.target.value }))}
              style={{ width: '100%', background: 'var(--cream)', border: '1.5px solid var(--border)', borderRadius: 10, padding: '0.75rem 1rem', fontSize: '0.85rem', fontFamily: 'Poppins, sans-serif', resize: 'vertical', marginBottom: '0.75rem', color: 'var(--dark)' }}
            />
            {reviewError && <p style={{ fontSize: '0.78rem', color: '#991B1B', marginBottom: '0.5rem' }}>{reviewError}</p>}
            <button type="submit" disabled={submitting} style={{
              padding: '0.65rem 1.5rem', borderRadius: 9, border: 'none',
              background: 'var(--orange)', color: '#fff', fontWeight: 700, fontSize: '0.84rem',
              cursor: submitting ? 'not-allowed' : 'pointer', opacity: submitting ? 0.7 : 1,
              fontFamily: 'Poppins, sans-serif',
            }}>
              {submitting ? 'Submitting…' : 'Submit Review'}
            </button>
          </form>
        ) : (
          <p style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
            <Link to="/login" style={{ color: 'var(--orange)', fontWeight: 700 }}>Log in</Link> to leave a review.
          </p>
        )}
      </div>
    </div>
  )
}

export default RecipePage
