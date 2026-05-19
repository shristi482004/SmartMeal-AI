// src/pages/SavedPlans/SavedPlansPage.jsx
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, Calendar, Utensils, DollarSign, Trash2, ArrowRight, PlusCircle, Heart } from 'lucide-react'
import { getMyPlans, savePlan, toggleFavoritePlan, deletePlan } from '../../services/mealService'

const SavedPlansPage = () => {
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(null)

  useEffect(() => {
    getMyPlans()
      .then(res => setPlans(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const handleDelete = async (id) => {
    setDeleting(id)
    try {
      await deletePlan(id)
      setPlans(p => p.filter(pl => pl._id !== id))
    } catch {}
    setDeleting(null)
  }

  const handleToggleFavorite = async (id) => {
    try {
      await toggleFavoritePlan(id)
      setPlans(p => p.map(pl => pl._id === id ? { ...pl, isFavorite: !pl.isFavorite } : pl))
    } catch {}
  }

  const saved = plans.filter(p => p.isSaved)
  const recent = plans.filter(p => !p.isSaved)

  const PlanCard = ({ plan }) => (
    <div style={{
      background: '#fff', borderRadius: 18, border: '1px solid var(--border)',
      boxShadow: 'var(--shadow)', padding: '1.4rem',
      transition: 'all .22s',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'var(--shadow)' }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 42, height: 42, borderRadius: 11, background: 'var(--orange-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Bookmark size={17} color="var(--orange)" />
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '0.92rem', fontWeight: 700, lineHeight: 1.3 }}>
              {plan.title || `${plan.preferences?.diet} — ${plan.preferences?.goal}`}
            </h3>
            <p style={{ fontSize: '0.7rem', color: 'var(--faint)', marginTop: 2 }}>
              {new Date(plan.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
            </p>
          </div>
        </div>
        <button
          onClick={() => handleToggleFavorite(plan._id)}
          title={plan.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
        >
          <Heart size={16} color={plan.isFavorite ? '#FF6B6B' : 'var(--faint)'} fill={plan.isFavorite ? '#FF6B6B' : 'none'} />
        </button>
      </div>

      {/* Meta chips */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: '1rem' }}>
        {[
          { icon: Calendar, text: `${plan.mealPlan?.length || 7} days` },
          { icon: Utensils, text: `${plan.preferences?.mealsPerDay || 3} meals/day` },
          { icon: DollarSign, text: `₹${plan.budgetSummary?.totalEstimated?.toLocaleString('en-IN') || plan.preferences?.budget}` },
        ].map(({ icon: Icon, text }) => (
          <span key={text} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'var(--cream)', color: 'var(--muted)', padding: '0.3rem 0.7rem', borderRadius: 7, fontSize: '0.74rem', fontWeight: 600 }}>
            <Icon size={11} /> {text}
          </span>
        ))}
        {plan.preferences?.cuisine && (
          <span style={{ background: 'var(--orange-light)', color: 'var(--orange)', padding: '0.3rem 0.7rem', borderRadius: 7, fontSize: '0.74rem', fontWeight: 600 }}>
            {plan.preferences.cuisine}
          </span>
        )}
      </div>

      {/* Allergens */}
      {plan.preferences?.allergens?.length > 0 && (
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: '1rem' }}>
          {plan.preferences.allergens.map(a => (
            <span key={a} style={{ background: '#FEF2F2', color: '#991B1B', padding: '0.2rem 0.55rem', borderRadius: 5, fontSize: '0.68rem', fontWeight: 700 }}>
              No {a}
            </span>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.85rem', borderTop: '1px solid var(--border)' }}>
        <Link
          to="/planner"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            fontSize: '0.8rem', fontWeight: 700, color: 'var(--orange)', textDecoration: 'none',
          }}
        >
          View Details <ArrowRight size={13} />
        </Link>
        <button
          onClick={() => handleDelete(plan._id)}
          disabled={deleting === plan._id}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--faint)', display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.76rem', fontFamily: 'Poppins, sans-serif', transition: 'color .18s' }}
          onMouseEnter={e => e.currentTarget.style.color = '#991B1B'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--faint)'}
        >
          <Trash2 size={13} /> {deleting === plan._id ? 'Deleting…' : 'Delete'}
        </button>
      </div>
    </div>
  )

  const Section = ({ title, items }) => (
    <div style={{ marginBottom: '2.5rem' }}>
      <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--muted)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '1rem' }}>{title}</h2>
      {items.length === 0 ? (
        <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--border)', padding: '2rem', textAlign: 'center', color: 'var(--faint)', fontSize: '0.85rem' }}>
          No plans here yet.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
          {items.map(p => <PlanCard key={p._id} plan={p} />)}
        </div>
      )}
    </div>
  )

  return (
    <div style={{ maxWidth: 1140, margin: '0 auto', padding: '2rem 1.5rem 3rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.7rem', fontWeight: 800, letterSpacing: '-0.02em' }}>My Meal Plans</h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginTop: 3 }}>All your generated and saved plans in one place.</p>
        </div>
        <Link
          to="/planner"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 7,
            padding: '0.6rem 1.25rem', borderRadius: 10, background: 'var(--orange)',
            color: '#fff', fontSize: '0.82rem', fontWeight: 600, textDecoration: 'none',
            boxShadow: '0 3px 14px rgba(232,98,42,.28)',
          }}
        >
          <PlusCircle size={15} /> New Plan
        </Link>
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          {[1, 2, 3].map(i => <div key={i} className="shimmer" style={{ height: 200 }} />)}
        </div>
      ) : plans.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
            <Bookmark size={28} color="var(--faint)" />
          </div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>No plans yet</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--muted)', marginBottom: '1.5rem' }}>Generate your first AI-powered meal plan to get started.</p>
          <Link
            to="/planner"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 7,
              padding: '0.75rem 1.5rem', borderRadius: 10, background: 'var(--orange)',
              color: '#fff', fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none',
            }}
          >
            <PlusCircle size={16} /> Generate a Plan
          </Link>
        </div>
      ) : (
        <>
          <Section title="Saved Plans" items={saved} />
          <Section title="Recent Plans" items={recent} />
        </>
      )}
    </div>
  )
}

export default SavedPlansPage
