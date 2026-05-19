import { X } from 'lucide-react';
import { useState } from 'react';

const SavePlanModal = ({ isOpen, onClose, onSave, plan }) => {
  const [title, setTitle] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Please enter a plan name');
      return;
    }
    setSaving(true);
    try {
      await onSave(title);
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <style>{`
        .save-plan-modal::-webkit-scrollbar {
          width: 8px;
        }
        .save-plan-modal::-webkit-scrollbar-track {
          background: transparent;
        }
        .save-plan-modal::-webkit-scrollbar-thumb {
          background: var(--border-mid);
          border-radius: 4px;
        }
      `}</style>
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
        justifyContent: 'center', zIndex: 1001, padding: '1rem'
      }} onClick={onClose}>
        <div className="save-plan-modal" style={{
          background: '#fff', borderRadius: 20, maxWidth: 500, width: '100%',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)', padding: '2rem'
        }} onClick={e => e.stopPropagation()}>
          {/* Close Button */}
          <button onClick={onClose} style={{
            position: 'absolute', top: '1.5rem', right: '1.5rem',
            background: 'none', border: 'none', fontSize: '1.5rem',
            cursor: 'pointer', color: 'var(--muted)'
          }}>
            <X size={24} />
          </button>

          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Save Your Plan</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--muted)', marginBottom: '1.5rem' }}>
            Give your meal plan a memorable name so you can find it later
          </p>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>Plan Name</label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g. This week's meal prep, Budget plan, etc."
                autoFocus
                maxLength="50"
                style={{
                  width: '100%', padding: '0.9rem', borderRadius: 10,
                  border: '1.5px solid var(--border)', fontSize: '0.95rem',
                  fontFamily: 'Poppins, sans-serif', boxSizing: 'border-box',
                  transition: 'all .2s'
                }}
                onFocus={e => e.currentTarget.style.borderColor = 'var(--orange)'}
                onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
              />
              <p style={{ fontSize: '0.75rem', color: 'var(--faint)', marginTop: '0.3rem' }}>
                {title.length}/50 characters
              </p>
            </div>

            {/* Summary */}
            {plan && (
              <div style={{
                background: 'var(--cream)', borderRadius: 12, padding: '1rem',
                marginBottom: '1.5rem', fontSize: '0.85rem', color: 'var(--mid)'
              }}>
                <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Plan Summary:</p>
                <div style={{ fontSize: '0.8rem', color: 'var(--muted)', lineHeight: 1.6 }}>
                  <p>🍽️ {plan.preferences?.mealsPerDay} meals/day</p>
                  <p>💰 Budget: ₹{plan.preferences?.budget?.toLocaleString?.('en-IN') || plan.preferences?.budget}</p>
                  <p>🥗 Diet: {plan.preferences?.diet}</p>
                  <p>🎯 Goal: {plan.preferences?.goal}</p>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <button
                type="button"
                onClick={onClose}
                disabled={saving}
                style={{
                  padding: '0.9rem', borderRadius: 10,
                  border: '1.5px solid var(--border)', background: '#fff',
                  color: 'var(--mid)', fontSize: '0.95rem', fontWeight: 600,
                  cursor: 'pointer', fontFamily: 'Poppins, sans-serif',
                  transition: 'all .2s'
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--dark)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving || !title.trim()}
                style={{
                  padding: '0.9rem', borderRadius: 10,
                  border: 'none', background: 'var(--orange)',
                  color: '#fff', fontSize: '0.95rem', fontWeight: 600,
                  cursor: saving || !title.trim() ? 'not-allowed' : 'pointer',
                  fontFamily: 'Poppins, sans-serif', transition: 'all .2s',
                  opacity: saving || !title.trim() ? 0.6 : 1,
                  boxShadow: '0 3px 14px rgba(232,98,42,.28)'
                }}
              >
                {saving ? 'Saving...' : 'Save Plan'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default SavePlanModal;
