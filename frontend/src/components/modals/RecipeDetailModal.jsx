import { X, ThumbsUp, MessageSquare, Bookmark, Share2 } from 'lucide-react';

const RecipeDetailModal = ({ post, isOpen, onClose, onLike, onComment, onSave, onShare }) => {
  if (!isOpen || !post) return null;

  const diffColor = (d) => d === 'Easy' ? { bg: 'var(--green-light)', col: 'var(--green)' }
    : d === 'Hard' ? { bg: '#FEF2F2', col: '#991B1B' }
    : { bg: 'var(--orange-light)', col: 'var(--orange)' };

  const dc = diffColor(post.difficulty);

  return (
    <>
      <style>{`
        .recipe-modal-content::-webkit-scrollbar {
          width: 8px;
        }
        .recipe-modal-content::-webkit-scrollbar-track {
          background: transparent;
        }
        .recipe-modal-content::-webkit-scrollbar-thumb {
          background: var(--border-mid);
          border-radius: 4px;
        }
        .recipe-modal-content::-webkit-scrollbar-thumb:hover {
          background: var(--muted);
        }
      `}</style>
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
        justifyContent: 'center', zIndex: 1000, padding: '1rem'
      }} onClick={onClose}>
        <div className="recipe-modal-content" style={{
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

        {/* Author Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.5rem' }}>
          <div style={{
            width: 48, height: 48, borderRadius: 12, background: 'var(--orange-light)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1rem', fontWeight: 700, color: 'var(--orange)'
          }}>
            {post.init}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '1rem', fontWeight: 700 }}>{post.name}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--faint)' }}>{post.role} · {post.time}</div>
          </div>
          <span style={{ background: dc.bg, color: dc.col, padding: '0.35rem 0.85rem', borderRadius: 8, fontSize: '0.85rem', fontWeight: 700 }}>{post.difficulty}</span>
        </div>

        {/* Title */}
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.3 }}>{post.title}</h2>

        {/* Description */}
        <p style={{ fontSize: '1rem', color: 'var(--muted)', lineHeight: 1.8, marginBottom: '1.5rem' }}>{post.desc}</p>

        {/* Tags */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          {post.tags.map(t => (
            <span key={t} style={{
              background: 'var(--stone)', color: 'var(--mid)', padding: '0.35rem 0.9rem',
              borderRadius: 8, fontSize: '0.85rem', fontWeight: 600
            }}>{t}</span>
          ))}
          <span style={{
            background: 'var(--orange-light)', color: 'var(--orange)',
            padding: '0.35rem 0.9rem', borderRadius: 8, fontSize: '0.85rem', fontWeight: 600
          }}>{post.calories} kcal</span>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem',
          padding: '1.5rem', background: 'var(--stone)', borderRadius: 12, marginBottom: '1.5rem'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--orange)' }}>{post.likes}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.3rem' }}>Likes</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--orange)' }}>{post.comments}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.3rem' }}>Comments</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--orange)' }}>—</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.3rem' }}>Saves</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.8rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
          <button onClick={onLike} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            padding: '0.7rem', borderRadius: 10, border: '1px solid var(--border)',
            background: 'transparent', color: 'var(--muted)', fontSize: '0.85rem',
            fontWeight: 600, cursor: 'pointer', transition: 'all .2s', fontFamily: 'Poppins, sans-serif'
          }} onMouseEnter={e => { e.currentTarget.style.background = 'var(--orange-light)'; e.currentTarget.style.color = 'var(--orange)'; e.currentTarget.style.borderColor = 'var(--orange)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--border)'; }}>
            <ThumbsUp size={14} /> Like
          </button>
          <button onClick={onComment} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            padding: '0.7rem', borderRadius: 10, border: '1px solid var(--border)',
            background: 'transparent', color: 'var(--muted)', fontSize: '0.85rem',
            fontWeight: 600, cursor: 'pointer', transition: 'all .2s', fontFamily: 'Poppins, sans-serif'
          }} onMouseEnter={e => { e.currentTarget.style.background = 'var(--blue-light)'; e.currentTarget.style.color = 'var(--blue)'; e.currentTarget.style.borderColor = 'var(--blue)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--border)'; }}>
            <MessageSquare size={14} /> Comment
          </button>
          <button onClick={onSave} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            padding: '0.7rem', borderRadius: 10, border: '1px solid var(--border)',
            background: 'transparent', color: 'var(--muted)', fontSize: '0.85rem',
            fontWeight: 600, cursor: 'pointer', transition: 'all .2s', fontFamily: 'Poppins, sans-serif'
          }} onMouseEnter={e => { e.currentTarget.style.background = 'var(--stone)'; e.currentTarget.style.color = 'var(--dark)'; e.currentTarget.style.borderColor = 'var(--dark)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--border)'; }}>
            <Bookmark size={14} /> Save
          </button>
          <button onClick={onShare} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            padding: '0.7rem', borderRadius: 10, border: '1px solid var(--border)',
            background: 'transparent', color: 'var(--muted)', fontSize: '0.85rem',
            fontWeight: 600, cursor: 'pointer', transition: 'all .2s', fontFamily: 'Poppins, sans-serif'
          }} onMouseEnter={e => { e.currentTarget.style.background = 'var(--green-light)'; e.currentTarget.style.color = 'var(--green)'; e.currentTarget.style.borderColor = 'var(--green)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--border)'; }}>
            <Share2 size={14} /> Share
          </button>
        </div>
        </div>
      </div>
    </>
  );
};

export default RecipeDetailModal;
