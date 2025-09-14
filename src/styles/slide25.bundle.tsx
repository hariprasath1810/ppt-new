import { cubicBezier, type Variants } from "framer-motion";

import reflectionImg from '../assets/Reflection and self correction.jpg';
import toolImg from '../assets/Tool augementation.png';
import decompositionImg from '../assets/Task decomposition.jpg';
import humanInLoopImg from '../assets/Humaninloop.jpg';
import memoryImg from '../assets/Memory and learning.png';
import multiAgentImg from '../assets/MULTIAGENT COLLABORATION.png';
import environmentImg from '../assets/Environment interaction.png';
import autonomousImg from '../assets/Autonomous system.jpg';

/* ===== Easing ===== */
export const EASE_CB = cubicBezier(0.2, 0.65, 0.3, 0.9);

/* ===== Variants ===== */
export const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_CB },
  },
};

/* ===== Data ===== */
export type UseCasePattern = { image: string; name: string; blurb: string };

const patternsGroup1: UseCasePattern[] = [
  { image: decompositionImg, name: "Task Decomposition", blurb: "A primary agent breaks down a complex goal into smaller sub-tasks for specialized agents to execute." },
  { image: toolImg, name: "Tool Augmentation", blurb: "Agents use external tools like APIs or code interpreters to perform complex, real-world actions." },
  { image: environmentImg, name: "Environment Interaction", blurb: "Agents perceive and act within digital environments, such as browsing websites or managing systems." },
  { image: memoryImg, name: "Memory & Learning", blurb: "Utilizes short and long-term memory to learn from past interactions and build context for future tasks." },
];

const patternsGroup2: UseCasePattern[] = [
  { image: multiAgentImg, name: "Multi-Agent Collaboration", blurb: "Specialized agents with different roles work together to achieve a common goal." },
  { image: humanInLoopImg, name: "Human-in-the-Loop", blurb: "Agents collaborate with humans, requesting feedback, clarification, or approval for decisions." },
  { image: reflectionImg, name: "Reflection & Self-Correction", blurb: "Agents review their actions, identify errors, and refine their approach to improve performance." },
  { image: autonomousImg, name: "Autonomous Systems", blurb: "Complex, multi-agent systems that collaborate to manage entire workflows." },
];

// Combined array for a single, compact grid layout
export const allPatterns: UseCasePattern[] = [
  ...patternsGroup1,
  ...patternsGroup2,
];