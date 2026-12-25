import * as React from "react";
import {
  Heart,
  Video,
  Gift,
  Camera,
  Mountain,
  ChevronLeft,
  ChevronRight,
  Building,
  Target,
  Leaf,
  Film,
  Compass,
  Music,
  Share2,
  Check,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import MasonryGrid from "./MasonryGrid";
import mediaData from "../data/media.json";
import '../index.css';

const PAGE_SIZE = 24;

const items = [
  {
    id: 1,
    mediaKey: "short-films",
    title: "Short Films",
    description: "Cinematic moments capturing your special day.",
    imgSrc: "/Cover/short-films.webp",
    icon: <Heart size={24} />,
    linkHref: "#",
  },
  {
    id: 2,
    mediaKey: "brand-films",
    title: "Brand Films",
    description: "High-impact visual storytelling for bold brands.",
    imgSrc: "/Cover/product.webp",
    icon: <Film size={24} />,
    linkHref: "#",
  },
  {
    id: 3,
    mediaKey: "product",
    title: "Product",
    description: "Stunning visuals and professional product cinematography.",
    imgSrc: "/Cover/product.webp",
    icon: <Video size={24} />,
    linkHref: "#",
  },
  {
    id: 4,
    mediaKey: "fashion",
    title: "Fashion",
    description: "Vibrant photography elevating your fashion identity.",
    imgSrc: "/Cover/fashion.webp",
    icon: <Gift size={24} />,
    linkHref: "#",
  },
  {
    id: 5,
    mediaKey: "food",
    title: "Food",
    description: "Mouthwatering culinary visuals for your brand.",
    imgSrc: "/Cover/food.webp",
    icon: <Camera size={24} />,
    linkHref: "#",
  },
  {
    id: 6,
    mediaKey: "documentaries",
    title: "Documentaries",
    description: "Raw and authentic real-world storytelling.",
    imgSrc: "/Cover/documentary.webp",
    icon: <Mountain size={24} />,
    linkHref: "#",
  },
  {
    id: 7,
    mediaKey: "architecture",
    title: "Architecture",
    description: "Striking structural photography highlighting modern design.",
    imgSrc: "/Cover/architecture.webp",
    icon: <Building size={24} />,
    linkHref: "#",
  },
  {
    id: 8,
    mediaKey: "sports",
    title: "Sports",
    description: "Dynamic action shots freezing perfect moments.",
    imgSrc: "/Cover/sports.webp",
    icon: <Target size={24} />,
    linkHref: "#",
  },
  {
    id: 9,
    mediaKey: "wildlife",
    title: "Wildlife",
    description: "Breathtaking glimpses capturing untamed natural beauty.",
    imgSrc: "/Cover/wildlife.webp",
    icon: <Leaf size={24} />,
    linkHref: "#",
  },
  {
    id: 10,
    mediaKey: "street-photography",
    title: "Street",
    description: "Candid urban frames and everyday stories.",
    imgSrc: "https://cdn.jsdelivr.net/gh/SivaGaneshv1729/karna-media@main/street-photography/01-thumb.webp",
    icon: <Camera size={24} />,
    linkHref: "#",
  },
  {
    id: 11,
    mediaKey: "north",
    title: "North",
    description: "Vibrant travel and cultural frames from North India.",
    imgSrc: "https://cdn.jsdelivr.net/gh/SivaGaneshv1729/karna-media@main/north/01-thumb.webp",
    icon: <Compass size={24} />,
    linkHref: "#",
  },
  {
    id: 12,
    mediaKey: "telangana-folk-songs",
    title: "Folk Songs",
    description: "Celebrating Telangana's rich folk music and heritage.",
    imgSrc: "/Cover/documentary.webp",
    icon: <Music size={24} />,
    linkHref: "#",
  }
];

const VISIBLE_CARDS = 7;

const ExpandingCards = () => {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [startIndex, setStartIndex] = React.useState(0);
  const [isDesktop, setIsDesktop] = React.useState(false);
  const [selectedGallery, setSelectedGallery] = React.useState(null);
  const [enlargedImage, setEnlargedImage] = React.useState(null);
  const [enlargedId, setEnlargedId] = React.useState(null);
  const [copiedKey, setCopiedKey] = React.useState(null);
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE);

  // Sync modal/lightbox state from URL query params (?category=...&photo=...)
  React.useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const catKey = params.get('category');
      const photoId = params.get('photo');

      if (catKey) {
        const foundCat = items.find((i) => i.mediaKey === catKey);
        if (foundCat) {
          setSelectedGallery(foundCat);
          document.body.style.overflow = 'hidden';
          if (photoId) {
            const list = mediaData[catKey] || [];
            const foundPhoto = list.find((p) => p.id === photoId);
            if (foundPhoto) {
              setEnlargedImage(foundPhoto.full);
              setEnlargedId(foundPhoto.id);
              return;
            }
          }
          setEnlargedImage(null);
          setEnlargedId(null);
          return;
        }
      }
      setSelectedGallery(null);
      setEnlargedImage(null);
      setEnlargedId(null);
      document.body.style.overflow = '';
    };

    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const updateUrl = (categoryKey, photoId) => {
    const url = new URL(window.location.href);
    if (categoryKey) {
      url.searchParams.set('category', categoryKey);
    } else {
      url.searchParams.delete('category');
    }
    if (photoId) {
      url.searchParams.set('photo', photoId);
    } else {
      url.searchParams.delete('photo');
    }
    window.history.pushState({}, '', url.toString());
  };

  const copyShareUrl = async (key, categoryKey, photoId) => {
    const url = new URL(window.location.href);
    url.searchParams.set('category', categoryKey);
    if (photoId) url.searchParams.set('photo', photoId);
    else url.searchParams.delete('photo');
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Fallback: ignore if clipboard API unavailable
    }
  };

  const maxStart = Math.max(0, items.length - VISIBLE_CARDS);
  const visibleItems = React.useMemo(
    () => items.slice(startIndex, startIndex + VISIBLE_CARDS),
    [startIndex]
  );

  React.useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const gridStyle = React.useMemo(() => {
    if (activeIndex === null) return {};

    if (isDesktop) {
      const columns = visibleItems
        .map((_, index) => (index === activeIndex ? "5fr" : "1fr"))
        .join(" ");
      return { gridTemplateColumns: columns };
    }
    return {};
  }, [activeIndex, visibleItems, isDesktop]);

  const handleNext = () => {
    setStartIndex((i) => Math.min(i + 1, maxStart));
    setActiveIndex(VISIBLE_CARDS - 1);
  };

  const handlePrev = () => {
    setStartIndex((i) => Math.max(i - 1, 0));
    setActiveIndex(0);
  };

  const openGallery = (item) => {
    setSelectedGallery(item);
    setVisibleCount(PAGE_SIZE);
    document.body.style.overflow = 'hidden';
    updateUrl(item.mediaKey, null);
  };

  const activeMedia = React.useMemo(() => {
    if (!selectedGallery) return [];
    return mediaData[selectedGallery.mediaKey] || [];
  }, [selectedGallery]);

  const closeGallery = () => {
    setSelectedGallery(null);
    setEnlargedImage(null);
    setEnlargedId(null);
    document.body.style.overflow = '';
    updateUrl(null, null);
  };

  const openPhoto = (media) => {
    setEnlargedImage(media.full);
    setEnlargedId(media.id || null);
    if (selectedGallery) {
      updateUrl(selectedGallery.mediaKey, media.id || null);
    }
  };

  const closePhoto = () => {
    setEnlargedImage(null);
    setEnlargedId(null);
    if (selectedGallery) {
      updateUrl(selectedGallery.mediaKey, null);
    }
  };

  return (
    <>
      <section id="gallery" className="section-works" style={{ paddingBottom: '120px', paddingTop: '120px' }}>
        <div style={{ textAlign: 'center', marginBottom: isDesktop ? '60px' : '36px', padding: '0 20px' }}>
          <motion.h2
            className="display-text"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', margin: '0 0 10px 0' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            OUR WORKS
          </motion.h2>
          <motion.p
            style={{ color: 'var(--primary-red)', textTransform: 'uppercase', letterSpacing: '4px', fontWeight: 'bold', fontSize: '14px', margin: 0 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Explore our visual journeys
          </motion.p>
        </div>
        {isDesktop ? (
          <div style={{ position: 'relative', maxWidth: '1500px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '20px', padding: '0 24px' }}>
            <motion.button
              type="button"
              onClick={handlePrev}
              disabled={startIndex === 0}
              aria-label="Previous category"
              whileHover={startIndex > 0 ? { scale: 1.1, color: 'var(--primary-red)' } : undefined}
              animate={startIndex > 0 ? { x: [0, -5, 0] } : { x: 0 }}
              transition={{ duration: 2, repeat: startIndex > 0 ? Infinity : 0, ease: 'easeInOut' }}
              style={{
                flexShrink: 0,
                background: 'none',
                border: 'none',
                color: startIndex === 0 ? 'rgba(255,255,255,0.2)' : '#fff',
                cursor: startIndex === 0 ? 'default' : 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
                padding: '8px',
              }}
            >
              <ChevronLeft size={36} strokeWidth={2} />
            </motion.button>

            <ul
              className="expanding-cards-container"
              style={{
                ...gridStyle,
                gridTemplateRows: '1fr',
                flex: 1,
                margin: '10px auto 40px',
                padding: 0,
              }}
            >
              {visibleItems.map((item, index) => (
                <li
                  key={item.id}
                  className="expanding-card"
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => openGallery(item)}
                  tabIndex={0}
                  data-active={activeIndex === index}
                >
                  <img
                    src={item.imgSrc}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="expanding-card-img"
                  />
                  <div className="expanding-card-gradient" />

                  <article className="expanding-card-content">
                    <h3 className="expanding-card-title-vertical display-text">
                      {item.title}
                    </h3>

                    <div className="expanding-card-icon">
                      {item.icon}
                    </div>

                    <h3 className="expanding-card-title display-text">
                      {item.title}
                    </h3>

                    <p className="expanding-card-desc">
                      {item.description}
                    </p>

                    {activeIndex === index && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        style={{ marginTop: '10px', fontSize: '12px', color: 'var(--primary-red)', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 'bold' }}
                      >
                        Click to open gallery →
                      </motion.div>
                    )}
                  </article>
                </li>
              ))}
            </ul>

            <motion.button
              type="button"
              onClick={handleNext}
              disabled={startIndex >= maxStart}
              aria-label="Next category"
              whileHover={startIndex < maxStart ? { scale: 1.1, color: 'var(--primary-red)' } : undefined}
              animate={startIndex < maxStart ? { x: [0, 5, 0] } : { x: 0 }}
              transition={{ duration: 2, repeat: startIndex < maxStart ? Infinity : 0, ease: 'easeInOut' }}
              style={{
                flexShrink: 0,
                background: 'none',
                border: 'none',
                color: startIndex >= maxStart ? 'rgba(255,255,255,0.2)' : '#fff',
                cursor: startIndex >= maxStart ? 'default' : 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
                padding: '8px',
              }}
            >
              <ChevronRight size={36} strokeWidth={2} />
            </motion.button>
          </div>
        ) : (
          <>
            <div className="mobile-works-grid">
              {visibleItems.slice(0, 6).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="mobile-work-card"
                  onClick={() => openGallery(item)}
                  aria-label={`Open ${item.title} gallery`}
                >
                  <img
                    src={item.imgSrc}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="mobile-work-overlay">
                    <div className="mobile-work-icon">{item.icon}</div>
                    <h3 className="mobile-work-title display-text">{item.title}</h3>
                    <span className="mobile-work-cta">Explore →</span>
                  </div>
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '28px', marginTop: '28px' }}>
              <motion.button
                type="button"
                onClick={handlePrev}
                disabled={startIndex === 0}
                style={{
                  background: 'none',
                  border: 'none',
                  color: startIndex === 0 ? 'rgba(255,255,255,0.25)' : '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  textTransform: 'uppercase',
                  letterSpacing: '2px',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  cursor: startIndex === 0 ? 'default' : 'pointer',
                }}
              >
                <ChevronLeft size={28} strokeWidth={2} />
              </motion.button>
              <motion.button
                type="button"
                onClick={handleNext}
                disabled={startIndex >= maxStart}
                aria-label="Next category"
                style={{
                  background: 'none',
                  border: 'none',
                  color: startIndex >= maxStart ? 'rgba(255,255,255,0.25)' : '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '6px',
                  cursor: startIndex >= maxStart ? 'default' : 'pointer',
                }}
              >
                <ChevronRight size={28} strokeWidth={2} />
              </motion.button>
            </div>
          </>
        )}
      </section>

      {/* Fullscreen Masonry Modal */}
      <AnimatePresence>
        {selectedGallery && (
          <motion.div
            className="masonry-modal-overlay"
            data-lenis-prevent="true"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="masonry-modal-header" style={{ alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <motion.h2
                  className="display-text"
                  style={{ fontSize: 'clamp(2rem, 8vw, 4rem)', margin: 0, lineHeight: 1 }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {selectedGallery.title}
                </motion.h2>
                <motion.p
                  style={{ color: 'var(--primary-red)', marginTop: '15px', fontSize: '15px', maxWidth: '600px', letterSpacing: '1px', textTransform: 'uppercase' }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {selectedGallery.description}
                </motion.p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => copyShareUrl('cat', selectedGallery.mediaKey, null)}
                  title="Copy shareable link"
                  aria-label="Share category link"
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    border: 'none',
                    color: copiedKey === 'cat' ? '#4ade80' : 'white',
                    padding: '12px',
                    borderRadius: '50%',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background 0.3s'
                  }}
                >
                  {copiedKey === 'cat' ? <Check size={22} /> : <Share2 size={22} />}
                </button>
                <button
                  onClick={closeGallery}
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    border: 'none',
                    color: 'white',
                    padding: '12px',
                    borderRadius: '50%',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background 0.3s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--primary-red)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                >
                  <X size={28} />
                </button>
              </div>
            </div>

            <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
              {activeMedia.length > 0 ? (
                <>
                  <MasonryGrid
                    items={activeMedia.slice(0, visibleCount)}
                    gap="10px"
                    staggerDelay={0.04}
                    renderItem={(media, i) => (
                      <img
                        src={media.thumb}
                        alt={media.alt || `${selectedGallery.title} ${i + 1}`}
                        width={media.w}
                        height={media.h}
                        loading="lazy"
                        decoding="async"
                        style={{
                          width: '100%',
                          height: 'auto',
                          aspectRatio: media.w && media.h ? `${media.w} / ${media.h}` : undefined,
                          display: 'block',
                          borderRadius: '8px',
                          cursor: 'pointer'
                        }}
                        onClick={() => openPhoto(media)}
                      />
                    )}
                  />
                  {visibleCount < activeMedia.length && (
                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
                      <button
                        type="button"
                        className="btn btn-white"
                        onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                      >
                        Load More ({activeMedia.length - visibleCount} remaining)
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div style={{
                  textAlign: 'center',
                  padding: '80px 20px',
                  border: '1px dashed rgba(255,255,255,0.2)',
                  borderRadius: '16px',
                  color: 'var(--text-secondary)'
                }}>
                  <p style={{ fontSize: '1.1rem', marginBottom: '8px', color: '#fff', textTransform: 'uppercase', letterSpacing: '2px' }}>
                    Coming Soon
                  </p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0 }}>
                    Media for {selectedGallery.title} is currently being uploaded. Check back shortly!
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enlarged Single Image Modal */}
      <AnimatePresence>
        {enlargedImage && (
          <motion.div
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0,0,0,0.95)',
              zIndex: 2000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '40px'
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePhoto}
          >
            <div style={{ position: 'absolute', top: '24px', right: '24px', display: 'flex', gap: '10px' }} onClick={(e) => e.stopPropagation()}>
              {selectedGallery && enlargedId && (
                <button
                  type="button"
                  onClick={() => copyShareUrl('photo', selectedGallery.mediaKey, enlargedId)}
                  title="Copy direct photo link"
                  aria-label="Share photo link"
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    border: 'none',
                    color: copiedKey === 'photo' ? '#4ade80' : 'white',
                    padding: '10px',
                    borderRadius: '50%',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  {copiedKey === 'photo' ? <Check size={22} /> : <Share2 size={22} />}
                </button>
              )}
              <button
                onClick={closePhoto}
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  border: 'none',
                  color: 'white',
                  padding: '10px',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backdropFilter: 'blur(10px)',
                  transition: 'background 0.3s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'var(--primary-red)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
              >
                <X size={28} />
              </button>
            </div>
            <motion.img
              src={enlargedImage}
              alt="Enlarged gallery view"
              style={{
                maxWidth: '92vw',
                maxHeight: '90vh',
                width: 'auto',
                height: 'auto',
                borderRadius: '8px',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                objectFit: 'contain'
              }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image itself
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ExpandingCards;
