import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import MasonryGrid from "./MasonryGrid";
import mediaData from "../data/media.json";

const PAGE_SIZE = 30;

const CATEGORY_LABELS = {
  all: "All",
  product: "Product",
  food: "Food",
  sports: "Sports",
  fashion: "Fashion",
  documentaries: "Documentaries",
  architecture: "Architecture",
  wildlife: "Wildlife",
  "street-photography": "Street",
  north: "North",
};

const allMedia = Object.entries(mediaData).flatMap(([category, list]) =>
  list.map((item) => ({ ...item, category }))
);

const availableCategories = [
  "all",
  ...Object.keys(mediaData).filter((key) => mediaData[key]?.length > 0),
];

const FullGallery = ({ isOpen, onClose }) => {
  const [enlargedImage, setEnlargedImage] = React.useState(null);
  const [activeCategory, setActiveCategory] = React.useState("all");
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE);

  // Prevent background scrolling when modal is open
  React.useEffect(() => {
    if (isOpen || enlargedImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, enlargedImage]);

  const filteredMedia = React.useMemo(() => {
    if (activeCategory === "all") return allMedia;
    return allMedia.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="masonry-modal-overlay"
            data-lenis-prevent="true"
            style={{
              position: "fixed",
              inset: 0,
              backgroundColor: "var(--bg-black)",
              zIndex: 1000,
              overflowY: "auto",
              WebkitOverflowScrolling: "touch",
              padding: "24px 16px 80px",
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.25 }}
          >
            <div style={{ maxWidth: "1600px", margin: "0 auto", position: "relative" }}>
              <button
                onClick={onClose}
                aria-label="Close all photos"
                style={{
                  position: "fixed",
                  top: "20px",
                  right: "20px",
                  background: "rgba(255,255,255,0.12)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "white",
                  padding: "10px",
                  borderRadius: "50%",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 1500,
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--primary-red)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.12)")}
              >
                <X size={24} />
              </button>

              <div style={{ textAlign: "center", marginBottom: "28px", marginTop: "32px" }}>
                <h2
                  className="display-text"
                  style={{ fontSize: "clamp(2.4rem, 5vw, 4.2rem)", margin: "0 0 8px 0" }}
                >
                  ALL PHOTOS
                </h2>
                <p
                  style={{
                    color: "var(--primary-red)",
                    textTransform: "uppercase",
                    letterSpacing: "3px",
                    fontWeight: "bold",
                    fontSize: "12px",
                    margin: 0,
                  }}
                >
                  {filteredMedia.length} curated shots across all categories
                </p>
              </div>

              {/* Filter Chips */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: "8px",
                  marginBottom: "32px",
                  padding: "0 8px",
                }}
              >
                {availableCategories.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategoryChange(cat)}
                      style={{
                        padding: "8px 16px",
                        borderRadius: "999px",
                        fontSize: "12px",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "1px",
                        border: isActive
                          ? "1px solid var(--primary-red)"
                          : "1px solid rgba(255,255,255,0.18)",
                        background: isActive ? "var(--primary-red)" : "rgba(255,255,255,0.05)",
                        color: "#fff",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                      }}
                    >
                      {CATEGORY_LABELS[cat] || cat}
                    </button>
                  );
                })}
              </div>

              <MasonryGrid
                items={filteredMedia.slice(0, visibleCount)}
                gap="12px"
                staggerDelay={0.03}
                renderItem={(item, i) => (
                  <div
                    key={`${item.category}-${i}`}
                    style={{ overflow: "hidden", borderRadius: "10px" }}
                  >
                    <img
                      src={item.thumb}
                      alt={item.alt || `Gallery photo ${i + 1}`}
                      width={item.w}
                      height={item.h}
                      loading="lazy"
                      decoding="async"
                      style={{
                        width: "100%",
                        height: "auto",
                        aspectRatio: item.w && item.h ? `${item.w} / ${item.h}` : undefined,
                        display: "block",
                        cursor: "pointer",
                      }}
                      onClick={() => setEnlargedImage(item.full)}
                    />
                  </div>
                )}
              />

              {visibleCount < filteredMedia.length && (
                <div style={{ display: "flex", justifyContent: "center", marginTop: "40px" }}>
                  <button
                    type="button"
                    className="btn btn-white"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  >
                    Load More ({filteredMedia.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enlarged Single Image Lightbox */}
      <AnimatePresence>
        {enlargedImage && (
          <motion.div
            style={{
              position: "fixed",
              inset: 0,
              backgroundColor: "rgba(0,0,0,0.95)",
              zIndex: 2000,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setEnlargedImage(null)}
          >
            <button
              onClick={() => setEnlargedImage(null)}
              aria-label="Close enlarged image"
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                background: "rgba(255,255,255,0.12)",
                border: "none",
                color: "white",
                padding: "10px",
                borderRadius: "50%",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backdropFilter: "blur(10px)",
              }}
            >
              <X size={24} />
            </button>
            <motion.img
              src={enlargedImage}
              alt="Enlarged gallery view"
              style={{
                maxWidth: "92vw",
                maxHeight: "90vh",
                width: "auto",
                height: "auto",
                borderRadius: "8px",
                boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
                objectFit: "contain",
              }}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FullGallery;
