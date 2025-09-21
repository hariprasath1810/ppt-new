import type * as React from 'react';
import { cubicBezier, type Variants } from 'framer-motion';

// ... (variants and motion snippets are the same as before) ...
export const EASE = cubicBezier(0.2, 0.65, 0.3, 0.9);
export const containerVariants: Variants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08, when: 'beforeChildren' } } };
export const itemVariants: Variants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } };
export const cardHoverAnim = { y: -4, scale: 1.02, boxShadow: '0 8px 12px -3px rgb(0 0 0 / 0.1)' } as const;
export const titleAnim = { initial: { y: -10, opacity: 0 }, whileInView: { y: 0, opacity: 1 }, viewport: { once: true }, transition: { duration: 0.5, ease: EASE } };
export const gridAnim = { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.2 } };
export const bottomHintAnim = { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: { once: true }, transition: { duration: 0.6, delay: 0.4 } };


/** Styles (Compacted for fitting in a slide) */
export const slide19RootStyle: React.CSSProperties = {
  background: '#FFFFFF',
  color: '#111827',
  fontFamily: "'Nunito Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  height: '100%',
  padding: '24px',
  boxSizing: 'border-box',
};

export const titleContainerStyle: React.CSSProperties = {
  textAlign: 'center',
  marginBottom: '24px',
};

export const titleStyle: React.CSSProperties = {
  fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
  background: 'linear-gradient(90deg,#4e83c3)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  letterSpacing: 0.2,
  fontFamily: "'Nunito Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  margin: 0,
};

export const mainContentContainerStyle: React.CSSProperties = {
  width: '100%',
  maxWidth: '1200px',
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
};

export const sectionStyle: React.CSSProperties = {
  width: '100%',
  background: 'white',
  borderRadius: '16px',
  padding: '16px',
  border: '1px solid #E5E7EB',
  boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.07)',
};

export const sectionHeadingStyle: React.CSSProperties = {
  fontSize: 'clamp(1.8rem, 2.5vw, 1.2rem)',
  fontWeight: 700,
  color: '#111827',
  marginBottom: '16px',
  paddingLeft: '8px',
  textAlign: 'center',
};

export const gridStyle: React.CSSProperties = {
  display: 'grid',
  // This is the key style that must be set to 4 columns
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: '16px',
};

export const cardStyle: React.CSSProperties = {
  background: '#ffffff',
  borderRadius: '12px',
  border: '1px solid #E5E7EB',
  boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
};

export const cardImageStyle: React.CSSProperties = {
  width: '100%',
  height: '110px',
  objectFit: 'cover',
};

export const cardContentStyle: React.CSSProperties = {
  padding: '12px',
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  flexGrow: 1,
};

export const cardHeadingStyle: React.CSSProperties = {
  fontWeight: 700,
  fontSize: '1.3rem',
  color: '#1F2937',
  textAlign: 'left',
};

export const cardBlurbStyle: React.CSSProperties = {
  color: '#4B5563',
  fontSize: '1.1rem',
  lineHeight: 1.4,
  textAlign: 'left',
  fontWeight: 400,
};

export const bottomHintStyle: React.CSSProperties = {
  marginTop: '24px',
  fontSize: '0.8rem',
  color: '#6B7281',
  textAlign: 'center',
  maxWidth: '500px',
};