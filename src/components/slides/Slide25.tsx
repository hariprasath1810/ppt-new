'use client';

import * as React from "react";
import { motion } from "framer-motion";
import {
  slideContainer,
  sectionTitleStyle,
  featureCardStyle,
  cardTitleStyle,
  cardTextStyle,
} from "../../styles/slideStyles";

import {
  containerVariants,
  itemVariants,
  allPatterns,
} from "../../styles/slide25.bundle";

const AgenticPatternsSlide: React.FC = () => {
  return (
    // Adjust padding to give more vertical space
    <div style={{...slideContainer, display: 'flex', flexDirection: 'column', justifyContent: 'left', padding: '20px 40px' }}>
      {/* Main Title */}
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{ ...sectionTitleStyle, fontSize: '2.8rem', marginBottom: '25px', flexShrink: 0 }}
      >
        Agentic AI Patterns
      </motion.h2>

      {/* A single grid for all 8 patterns */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "50px",
          width: "100%",
          maxWidth: "1400px",
          margin: "15px 15px",
        }}
      >
        {allPatterns.map(({ image, name, blurb }) => (
          <motion.div key={name} variants={itemVariants} style={{...featureCardStyle, padding: '16px'}}>
             <img 
               src={image} 
               alt={name} 
               style={{ 
                 width: "100%", 
                 height: "120px", // Further reduced image height
                 objectFit: "contain", 
                 marginBottom: "10px" 
               }} 
             />
             <div>
               <div style={{...cardTitleStyle, fontSize: '1.3rem', marginBottom: '8px',fontWeight:700}}>{name}</div>
               <p style={{...cardTextStyle, fontSize: '1.2rem', lineHeight: 1.4}}>{blurb}</p>
             </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default AgenticPatternsSlide;