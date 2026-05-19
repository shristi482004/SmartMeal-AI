// src/pages/Community/CommunityPage.jsx
import { useState, useEffect } from 'react';
import { Upload, ThumbsUp, MessageSquare, Bookmark, Filter } from 'lucide-react';
import { getRecipes, toggleLike } from '../../services/recipeService';
import { useAuth } from '../../context/AuthContext';
import { COMMUNITY_TAGS } from '../../constants';
import RecipeDetailModal from '../../components/modals/RecipeDetailModal';
import ShareRecipeModal from '../../components/modals/ShareRecipeModal';

const MOCK_POSTS = [
  { _id: '1', name: 'Riya M.', role: 'Nutrition Enthusiast', init: 'RM', title: 'My go-to High Protein breakfast bowl', desc: 'A quick 15-minute bowl that packs 32g of protein without any supplements. Perfect for gym mornings.', tags: ['High Protein', 'Breakfast', 'Quick'], likes: 142, comments: 28, time: '2h ago', difficulty: 'Easy', calories: 480 },
  { _id: '2', name: 'Kiran T.', role: 'Home Cook', init: 'KT', title: 'Budget Dal Tadka under ₹40', desc: 'Classic comfort food with a few simple upgrades. Making this every week and saving on food budget significantly.', tags: ['Budget', 'Vegetarian', 'Lunch'], likes: 87, comments: 15, time: '5h ago', difficulty: 'Easy', calories: 320 },
  { _id: '3', name: 'Samira K.', role: 'Fitness Coach', init: 'SK', title: 'Keto Paneer Tikka Meal Prep', desc: 'Batch cook this on Sunday and you have 4 keto-friendly lunches ready for the week. Macro-perfect.', tags: ['Keto', 'Meal Prep', 'High Protein'], likes: 201, comments: 44, time: '1d ago', difficulty: 'Medium', calories: 520 },
  { _id: '4', name: 'Dev R.', role: 'Student, IIT Bombay', init: 'DR', title: 'Hostel-friendly 5-ingredient meals', desc: 'When your kitchen is a shared microwave and kettle, these recipes save me ₹400 a week vs the canteen.', tags: ['Budget', 'Quick', 'Student'], likes: 388, comments: 76, time: '2d ago', difficulty: 'Easy', calories: 410 },
  { _id: '5', name: 'Anika P.', role: 'Dietitian', init: 'AP', title: 'Anti-inflammatory meal plan for PCOS', desc: 'Weeks of testing showed this combination reduces inflammation markers while keeping meals satisfying.', tags: ['Health', 'Vegetarian', 'Balanced'], likes: 255, comments: 62, time: '3d ago', difficulty: 'Medium', calories: 390 },
  { _id: '6', name: 'Mihir V.', role: 'Marathon Runner', init: 'MV', title: 'Carb-loading week: the right way', desc: 'Most runners get this wrong. This plan front-loads complex carbs strategically for race performance.', tags: ['High Carb', 'Performance', 'Endurance'], likes: 173, comments: 39, time: '4d ago', difficulty: 'Hard', calories: 640 },
];

const CommunityPage = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState(MOCK_POSTS);
  const [activeTag, setActiveTag] = useState('All');
  const [selectedPost, setSelectedPost] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  const filtered = activeTag === 'All' ? posts : posts.filter(p => p.tags.includes(activeTag));

  const diffColor = (d) => d === 'Easy' ? { bg: 'var(--green-light)', col: 'var(--green)' }
    : d === 'Hard' ? { bg: '#FEF2F2', col: '#991B1B' }
    : { bg: 'var(--orange-light)', col: 'var(--orange)' };

  const handleOpenDetailModal = (post) => {
    setSelectedPost(post);
    setIsDetailModalOpen(true);
  };

  const handleCloseDetailModal = () => {
    setIsDetailModalOpen(false);
    setSelectedPost(null);
  };

  const handleOpenShareModal = () => {
    if (!user) {
      alert('Please login to share a recipe');
      return;
    }
    setIsShareModalOpen(true);
  };

  const handleCloseShareModal = () => {
    setIsShareModalOpen(false);
  };

  const handleLike = () => {
    if (selectedPost) {
      setPosts(posts.map(p => p._id === selectedPost._id ? { ...p, likes: p.likes + 1 } : p));
      setSelectedPost({ ...selectedPost, likes: selectedPost.likes + 1 });
    }
  };

  const handleComment = () => {
    alert('Comment feature coming soon! You will be able to share your thoughts.');
  };

  const handleSave = () => {
    if (selectedPost) {
      alert('Recipe saved to your collection!');
    }
  };

  const handleShare = () => {
    if (selectedPost && navigator.share) {
      navigator.share({
        title: selectedPost.title,
        text: selectedPost.desc,
      }).catch(err => console.log('Error sharing:', err));
    } else {
      alert('Recipe link copied to clipboard!');
    }
  };

  return (
    <div style={{ maxWidth: 1140, margin: '0 auto', padding: '2rem 1.5rem 3rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.7rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Community Recipes</h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginTop: 3 }}>Discover and share meal plans with health-conscious eaters.</p>
        </div>
        {user && (
          <button onClick={handleOpenShareModal} style={{
            display: 'inline-flex', alignItems: 'center', gap: 7,
            padding: '0.6rem 1.25rem', borderRadius: 10, border: 'none', background: 'var(--orange)',
            color: '#fff', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer',
            boxShadow: '0 3px 14px rgba(232,98,42,.28)', fontFamily: 'Poppins, sans-serif',
          }}>
            <Upload size={15} /> Share a Recipe
          </button>
        )}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 7, marginBottom: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
        {COMMUNITY_TAGS.map((tag, i) => (
          <button key={tag} onClick={() => setActiveTag(tag)} style={{
            padding: '0.38rem 0.95rem', borderRadius: 50,
            border: `1.5px solid ${activeTag === tag ? 'var(--dark)' : 'var(--border-mid)'}`,
            background: activeTag === tag ? 'var(--dark)' : '#fff',
            color: activeTag === tag ? '#fff' : 'var(--muted)',
            fontSize: '0.76rem', fontWeight: 600, fontFamily: 'Poppins, sans-serif', cursor: 'pointer', transition: 'all .18s',
          }}>{tag}</button>
        ))}
        <button style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '0.38rem 0.9rem', borderRadius: 50, border: '1.5px solid var(--border-mid)',
          background: 'transparent', color: 'var(--muted)', fontSize: '0.76rem', fontWeight: 600,
          cursor: 'pointer', fontFamily: 'Poppins, sans-serif', marginLeft: 'auto',
        }}>
          <Filter size={12} /> Filter
        </button>
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
        {filtered.map(p => {
          const dc = diffColor(p.difficulty);
          return (
            <div key={p._id} onClick={() => handleOpenDetailModal(p)} style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--border)', boxShadow: 'var(--shadow)', padding: '1.35rem', cursor: 'pointer', transition: 'all .22s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}>
              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: '0.9rem' }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--orange-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '0.78rem', fontWeight: 700, color: 'var(--orange)' }}>
                  {p.init}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700 }}>{p.name}</div>
                  <div style={{ fontSize: '0.67rem', color: 'var(--faint)' }}>{p.role} · {p.time}</div>
                </div>
                <span style={{ background: dc.bg, color: dc.col, padding: '0.2rem 0.65rem', borderRadius: 6, fontSize: '0.7rem', fontWeight: 700 }}>{p.difficulty}</span>
              </div>

              <h4 style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.45rem', lineHeight: 1.35 }}>{p.title}</h4>
              <p style={{ fontSize: '0.78rem', color: 'var(--muted)', lineHeight: 1.65, marginBottom: '0.9rem' }}>{p.desc}</p>

              <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: '0.85rem' }}>
                {p.tags.map(t => (
                  <span key={t} style={{ background: 'var(--stone)', color: 'var(--mid)', padding: '0.2rem 0.65rem', borderRadius: 6, fontSize: '0.7rem', fontWeight: 700 }}>{t}</span>
                ))}
                <span style={{ background: 'var(--orange-light)', color: 'var(--orange)', padding: '0.2rem 0.65rem', borderRadius: 6, fontSize: '0.7rem', fontWeight: 700 }}>{p.calories} kcal</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingTop: '0.7rem', borderTop: '1px solid var(--border)' }}>
                <button style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none', color: 'var(--muted)', fontSize: '0.74rem', fontWeight: 600, fontFamily: 'Poppins, sans-serif', cursor: 'pointer' }}>
                  <ThumbsUp size={12} /> {p.likes}
                </button>
                <button style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none', color: 'var(--muted)', fontSize: '0.74rem', fontWeight: 600, fontFamily: 'Poppins, sans-serif', cursor: 'pointer' }}>
                  <MessageSquare size={12} /> {p.comments}
                </button>
                <button style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none', color: 'var(--muted)', fontSize: '0.74rem', fontWeight: 600, fontFamily: 'Poppins, sans-serif', cursor: 'pointer', marginLeft: 'auto' }}>
                  <Bookmark size={12} /> Save
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modals */}
      <RecipeDetailModal 
        post={selectedPost} 
        isOpen={isDetailModalOpen} 
        onClose={handleCloseDetailModal}
        onLike={handleLike}
        onComment={handleComment}
        onSave={handleSave}
        onShare={handleShare}
      />
      <ShareRecipeModal 
        isOpen={isShareModalOpen} 
        onClose={handleCloseShareModal}
      />
    </div>
  );
};

export default CommunityPage;
