import * as React from 'react';
import { motion } from 'framer-motion';
import { slideContainer } from '../../styles/slideStyles';
import {
  containerVariants,
  itemVariants,
  cardHoverAnim,
  titleAnim,
  gridAnim,
  bottomHintAnim,
  slide19RootStyle,
  titleContainerStyle,
  titleStyle,
  mainContentContainerStyle,
  sectionStyle,
  sectionHeadingStyle,
  gridStyle,
  cardStyle,
  cardImageStyle,
  cardContentStyle,
  cardHeadingStyle,
  cardBlurbStyle,
  bottomHintStyle,
} from '../../styles/slide19.bundle';

// Ensure all 8 image imports are correct
import healthcareImg from '../../assets/Health care.jpg';
import bankingImg from '../../assets/banling.jpg';
import manufacturingImg from '../../assets/manufracturing.jpg';
import softwareImg from '../../assets/Software.avif';
import travelImg from '../../assets/Travel and hospitality.jpg';
import educationImg from '../../assets/Education.avif';
import retailImg from '../../assets/retail.jpeg';
import mediaImg from '../../assets/media and marketing.png';

type UseCase = {
  image: string;
  name: string;
  blurb: string;
  delay: number;
};

// This array must contain 4 items
const transformingCases: UseCase[] = [
  { image: healthcareImg, name: 'Healthcare', blurb: 'Summarizes patient notes, flags risks, drafts discharge & prior-auth letters.', delay: 0.15 },
  { image: bankingImg, name: 'Banking', blurb: 'Automates KYC checks, fraud triage, and personalized portfolio nudges.', delay: 0.25 },
  { image: manufacturingImg, name: 'Manufacturing', blurb: 'Generates work instructions, detects defects from images, plans spare parts.', delay: 0.35 },
  { image: softwareImg, name: 'Software', blurb: 'Writes boilerplate, unit tests, and migration scripts with code reviews.', delay: 0.45 },
];

// This array must also contain 4 items
const enrichingCases: UseCase[] = [
  { image: travelImg, name: 'Travel & Hospitality', blurb: 'Builds itineraries, handles service queries, and writes property listings.', delay: 0.55 },
  { image: educationImg, name: 'Education', blurb: 'Creates adaptive lessons, instant feedback, and study plans per learner.', delay: 0.65 },
  { image: retailImg, name: 'Retail', blurb: 'Creates shoppable content, chat-based product guides, and smart offers.', delay: 0.75 },
  { image: mediaImg, name: 'Media & Marketing', blurb: 'Generates on-brand copy, storyboards, and multilingual campaigns.', delay: 0.85 },
];

// Helper function to render a grid of cards
const renderCardGrid = (cases: UseCase[]) => (
  <motion.div
    variants={containerVariants}
    {...gridAnim}
    style={gridStyle}
  >
    {cases.map(({ image, name, blurb, delay }) => (
      <motion.div
        key={name}
        variants={itemVariants}
        transition={{ delay }}
        whileHover={cardHoverAnim}
        style={cardStyle}
      >
        <img
          src={image}
          alt={`${name} use case`}
          style={cardImageStyle}
        />
        <div style={cardContentStyle}>
          <div style={cardHeadingStyle}>{name}</div>
          <div style={cardBlurbStyle}>{blurb}</div>
        </div>
      </motion.div>
    ))}
  </motion.div>
);

const Slide19: React.FC = () => {
  return (
    <div style={{ ...slideContainer, ...slide19RootStyle }}>
      <div style={titleContainerStyle}>
        <motion.h2 {...titleAnim} style={titleStyle}>
          GEN AI Usecases
        </motion.h2>
      </div>

      <div style={mainContentContainerStyle}>
        <motion.div variants={itemVariants} style={sectionStyle}>
          <h3 style={sectionHeadingStyle}>Transforming Operations</h3>
          {renderCardGrid(transformingCases)}
        </motion.div>

        <motion.div variants={itemVariants} style={sectionStyle}>
          <h3 style={sectionHeadingStyle}>Enriching Experiences</h3>
          {renderCardGrid(enrichingCases)}
        </motion.div>
      </div>

      <motion.div {...bottomHintAnim} style={bottomHintStyle}>
        Tip: Start with a narrow workflow, measure lift, then scale across adjacent processes.
      </motion.div>
    </div>
  );
};

export default Slide19;