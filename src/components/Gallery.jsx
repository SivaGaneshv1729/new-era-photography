import React, { useState, useMemo, useEffect } from 'react';
import { X } from 'lucide-react';
import mediaData from '../data/media.json';

const PAGE_SIZE = 24;

const CATEGORIES = [
  { key: 'product', title: 'Product', group: 'photography', cover: '/Cover/product.webp', desc: 'Clean, elevated commercial product imagery.' },
  { key: 'fashion', title: 'Fashion', group: 'photography', cover: '/Cover/fashion.webp', desc: 'Editorial lookbooks and identity campaigns.' },
  { key: 'food', title: 'Food', group: 'photography', cover: '/Cover/food.webp', desc: 'Warm, tactile culinary storytelling.' },
  { key: 'architecture', title: 'Architecture', group: 'photography', cover: '/Cover/architecture.webp', desc: 'Light, form, and spatial composition.' },
  { key: 'sports', title: 'Sports', group: 'photography', cover: '/Cover/sports.webp', desc: 'High-energy motion frozen in frame.' },
  { key: 'documentaries', title: 'Documentaries', group: 'photography', cover: '/Cover/documentary.webp', desc: 'Unscripted human and festival narratives.' },
  { key: 'wildlife', title: 'Wildlife', group: 'photography', cover: '/Cover/wildlife.webp', desc: 'Quiet moments from the untamed wild.' },
  { key: 'street-photography', title: 'Street', group: 'photography', cover: 'https://cdn.jsdelivr.net/gh/SivaGaneshv1729/karna-media@main/street-photography/01-thumb.webp', desc: 'Candid urban frames and everyday life.' },
  { key: 'north', title: 'North', group: 'photography', cover: 'https://cdn.jsdelivr.net/gh/SivaGaneshv1729/karna-media@main/north/01-thumb.webp', desc: 'Travel and cultural frames from North India.' },
  { key: 'short-films', title: 'Short Films', group: 'films', cover: '/Cover/short-films.webp', desc: 'Narrative cinema with emotional depth.' },
  { key: 'brand-films', title: 'Brand Films', group: 'films', cover: '/Cover/product.webp', desc: 'Motion campaigns built for modern brands.' },
  { key: 'telangana-folk-songs', title: 'Folk Songs', group: 'films', cover: '/Cover/documentary.webp', desc: 'Telangana folk music and heritage films.' },
];

const Gallery = () => {
  const [filter, setFilter] = useState('all');
  const [activeCat, setActiveCat] = useState(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [lightbox, setLightbox] = useState(null);

  const visibleCategories = useMemo(
    () => (filter === 'all' ? CATEGORIES : CATEGORIES.filter((c) => c.group === filter)),
    [filter]
  );

  const activeItems = useMemo(() => {
    if (!activeCat) return [];
    return mediaData[activeCat.key] || [];
  }, [activeCat]);

  useEffect(() => {
    if (activeCat || lightbox) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeCat, lightbox]);

  const openCategory = (cat) => {
    setActiveCat(cat);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section id="work" className="section">
      <div className="container">
        <span className="eyebrow">Selected Works</span>
        <h2 className="heading-lg">Twelve disciplines, one cohesive eye.</h2>

        <div className="v2-tabs" role="tablist" aria-label="Filter portfolio">
          {[
            { id: 'all', label: `All (${CATEGORIES.length})` },
            { id: 'photography', label: 'Photography (9)' },
            { id: 'films', label: 'Films (3)' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={filter === t.id}
              className={`v2-tab${filter === t.id ? ' active' : ''}`}
              onClick={() => setFilter(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="v2-works-grid">
          {visibleCategories.map((cat) => {
            const count = (mediaData[cat.key] || []).length;
            return (
              <button
                key={cat.key}
                type="button"
                className="v2-work-card"
                onClick={() => openCategory(cat)}
              >
                <div className="v2-work-thumb">
                  <img src={cat.cover} alt={cat.title} loading="lazy" decoding="async" />
                </div>
                <div className="v2-work-meta">
                  <span className="heading-md">{cat.title}</span>
                  <span className="v2-work-count">
                    {count > 0 ? `${count} Frames` : 'Coming Soon'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Modal (true source aspect ratios) */}
      {activeCat && (
        <div className="v2-modal" role="dialog" aria-modal="true">
          <div className="container">
            <div className="v2-modal-header">
              <div>
                <span className="eyebrow">{activeCat.group === 'films' ? 'Film Series' : 'Photography Series'}</span>
                <h2 className="heading-lg">{activeCat.title}</h2>
                <p className="body-lead" style={{ marginTop: 8 }}>{activeCat.desc}</p>
              </div>
              <button
                type="button"
                className="v2-close-btn"
                aria-label="Close gallery"
                onClick={() => setActiveCat(null)}
              >
                <X size={20} />
              </button>
            </div>

            {activeItems.length > 0 ? (
              <>
                <div className="v2-masonry">
                  {activeItems.slice(0, visibleCount).map((item, idx) => (
                    <div
                      key={idx}
                      className="v2-masonry-item"
                      onClick={() => setLightbox(item)}
                    >
                      <img
                        src={item.thumb}
                        alt={item.alt || `${activeCat.title} ${idx + 1}`}
                        width={item.w}
                        height={item.h}
                        loading="lazy"
                        decoding="async"
                        style={{
                          aspectRatio: item.w && item.h ? `${item.w} / ${item.h}` : undefined,
                        }}
                      />
                    </div>
                  ))}
                </div>

                {visibleCount < activeItems.length && (
                  <div style={{ display: 'flex', justifyContent: 'center', marginTop: 40 }}>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    >
                      Load More ({activeItems.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '80px 20px', border: '1px dashed var(--border)', borderRadius: 4 }}>
                <p className="heading-md">Coming Soon</p>
                <p style={{ color: 'var(--muted)', marginTop: 8 }}>
                  Media for {activeCat.title} is currently being uploaded.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Full-Resolution Lightbox */}
      {lightbox && (
        <div className="v2-lightbox" onClick={() => setLightbox(null)}>
          <button
            type="button"
            className="v2-close-btn"
            aria-label="Close lightbox"
            style={{ position: 'absolute', top: 20, right: 20 }}
            onClick={() => setLightbox(null)}
          >
            <X size={20} />
          </button>
          <img
            src={lightbox.full}
            alt={lightbox.alt || 'Full view'}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;
