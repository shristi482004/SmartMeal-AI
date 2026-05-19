import { X } from 'lucide-react';
import { useState } from 'react';

const ShareRecipeModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: [],
    difficulty: 'Easy',
    calories: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTagAdd = (tag) => {
    if (!formData.tags.includes(tag)) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tag]
      }));
    }
  };

  const handleTagRemove = (tag) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tag)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Send to backend
    alert('Recipe shared successfully!');
    onClose();
  };

  const availableTags = ['High Protein', 'Breakfast', 'Quick', 'Budget', 'Vegetarian', 'Lunch', 'Keto', 'Meal Prep', 'Student', 'Health', 'Balanced', 'High Carb', 'Performance', 'Endurance'];

  if (!isOpen) return null;

  return (
    <>
      <style>{`
        .share-modal-content::-webkit-scrollbar {
          width: 8px;
        }
        .share-modal-content::-webkit-scrollbar-track {
          background: transparent;
        }
        .share-modal-content::-webkit-scrollbar-thumb {
          background: var(--border-mid);
          border-radius: 4px;
        }
        .share-modal-content::-webkit-scrollbar-thumb:hover {
          background: var(--muted);
        }
      `}</style>
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
        justifyContent: 'center', zIndex: 1001, padding: '1rem'
      }} onClick={onClose}>
        <div className="share-modal-content" style={{
          background: '#fff', borderRadius: 20, maxWidth: 600, width: '100%',
          maxHeight: '85vh', overflow: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        padding: '2rem'
      }} onClick={e => e.stopPropagation()}>
        {/* Close Button */}
        <button onClick={onClose} style={{
          position: 'absolute', top: '1.5rem', right: '1.5rem',
          background: 'none', border: 'none', fontSize: '1.5rem',
          cursor: 'pointer', color: 'var(--muted)'
        }}>
          <X size={24} />
        </button>

        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>Share Your Recipe</h2>

        <form onSubmit={handleSubmit}>
          {/* Title */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>Recipe Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. My go-to High Protein breakfast bowl"
              required
              style={{
                width: '100%', padding: '0.75rem', borderRadius: 8,
                border: '1px solid var(--border)', fontSize: '0.95rem',
                fontFamily: 'Poppins, sans-serif', boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Description */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your recipe and why you love it..."
              required
              rows="4"
              style={{
                width: '100%', padding: '0.75rem', borderRadius: 8,
                border: '1px solid var(--border)', fontSize: '0.95rem',
                fontFamily: 'Poppins, sans-serif', boxSizing: 'border-box',
                resize: 'vertical'
              }}
            />
          </div>

          {/* Difficulty */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>Difficulty Level</label>
            <select
              name="difficulty"
              value={formData.difficulty}
              onChange={handleChange}
              style={{
                width: '100%', padding: '0.75rem', borderRadius: 8,
                border: '1px solid var(--border)', fontSize: '0.95rem',
                fontFamily: 'Poppins, sans-serif', boxSizing: 'border-box'
              }}
            >
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>

          {/* Calories */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>Calories (per serving)</label>
            <input
              type="number"
              name="calories"
              value={formData.calories}
              onChange={handleChange}
              placeholder="e.g. 450"
              required
              style={{
                width: '100%', padding: '0.75rem', borderRadius: 8,
                border: '1px solid var(--border)', fontSize: '0.95rem',
                fontFamily: 'Poppins, sans-serif', boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Tags */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>Tags (select up to 3)</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: '0.75rem' }}>
              {availableTags.map(tag => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => formData.tags.includes(tag) ? handleTagRemove(tag) : handleTagAdd(tag)}
                  style={{
                    padding: '0.5rem 0.9rem', borderRadius: 20,
                    border: `1.5px solid ${formData.tags.includes(tag) ? 'var(--orange)' : 'var(--border)'}`,
                    background: formData.tags.includes(tag) ? 'var(--orange-light)' : 'transparent',
                    color: formData.tags.includes(tag) ? 'var(--orange)' : 'var(--muted)',
                    fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
                    fontFamily: 'Poppins, sans-serif', transition: 'all .2s'
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
              {formData.tags.map(tag => (
                <span key={tag} style={{
                  background: 'var(--stone)', color: 'var(--mid)', padding: '0.3rem 0.75rem',
                  borderRadius: 6, fontSize: '0.8rem', fontWeight: 600, display: 'flex',
                  alignItems: 'center', gap: 5
                }}>
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleTagRemove(tag)}
                    style={{
                      background: 'none', border: 'none', color: 'inherit',
                      cursor: 'pointer', fontSize: '1rem', padding: 0
                    }}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            style={{
              width: '100%', padding: '1rem', borderRadius: 10,
              border: 'none', background: 'var(--orange)', color: '#fff',
              fontSize: '0.95rem', fontWeight: 700, cursor: 'pointer',
              fontFamily: 'Poppins, sans-serif', transition: 'all .2s',
              boxShadow: '0 3px 14px rgba(232,98,42,.28)'
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            Share Recipe
          </button>
        </form>
        </div>
      </div>
    </>
  );
};

export default ShareRecipeModal;
