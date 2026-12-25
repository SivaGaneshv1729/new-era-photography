import * as React from 'react';
import { motion } from 'framer-motion';

const MasonryGrid = ({
  items,
  renderItem,
  className = '',
  gap = '1rem',
  staggerDelay = 0.03,
}) => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.28,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.div
      className={`masonry-grid-container ${className}`}
      style={{ columnGap: gap }}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      role="list"
    >
      {items.map((item, index) => (
        <motion.div
          key={index}
          className="masonry-grid-item-container"
          variants={itemVariants}
          role="listitem"
        >
          <div className="masonry-grid-item-wrapper">
            <div className="masonry-grid-item-inner">
              {renderItem(item, index)}
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default MasonryGrid;
