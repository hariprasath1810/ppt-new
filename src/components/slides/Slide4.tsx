import React, { useMemo, useRef } from "react";
import { motion } from "framer-motion";
import {
  styles,
  listContainerVariants,
  leftItemVariants,
  rightItemVariants,
  floatAnim,
  titleInitial,
  titleAnimate,
  titleTransition,
  type Metric,
} from "../../styles/slide4.bundle";

export default function Slide4() {
  const leftMetrics: Metric[] = [
    { title: "86 B Parameters", color: "#60a5fa" },
    { title: "1T bit/s", color: "#60a5fa" },
    { title: "20 W of Power", color: "#60a5fa" },
  ];

  const rightMetrics: Metric[] = [
    { title: "1.7 T Parameters", color: "#4E83C3" },
    { title: "1T Byte/s", sub: "8x More Bandwidth", color: "#4E83C3" },
    { title: "1300 MWh of Energy", sub: "H100 NVIDIA", color: "#4E83C3" },
  ];

  const rootRef = useRef<HTMLDivElement>(null);

  const listContainerVariantsMemo = useMemo(() => listContainerVariants, []);
  const leftItemVariantsMemo = useMemo(() => leftItemVariants, []);
  const rightItemVariantsMemo = useMemo(() => rightItemVariants, []);

  return (
    <div ref={rootRef} style={styles.rootBox}>
      {/* --- Centered Slide Title --- */}
      <motion.h1
        initial={titleInitial}
        animate={titleAnimate}
        transition={titleTransition}
        style={styles.title}
      >
        2 Neural Networks
      </motion.h1>

      {/* Grid: [ Left | Circle | Right ] */}
      <div style={styles.grid}>
        {/* LEFT */}
        <motion.div
          variants={listContainerVariantsMemo}
          initial="hidden"
          animate="show"
          style={styles.wrapperLeft}
        >
          <div style={styles.wrapperTitle}>HUMAN Capabilities</div>
          <div style={styles.stackLeft}>
            {leftMetrics.map((m, idx) => (
              <motion.div
                key={`l-${idx}`}
                variants={leftItemVariantsMemo}
                {...floatAnim}
                whileHover={{ scale: 1.05, rotate: -1.5 }}
                whileTap={{ scale: 0.98 }}
                style={styles.cardLeft(m.color)}
              >
                <div style={styles.metricTitleLeft}>{m.title}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CENTER */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={styles.centerCircle}
        >
          <div style={styles.half}>
            <div style={{ fontSize: 48 }}>🧠</div>
            <div style={{ fontSize: 20, fontWeight: 600, color: "#4a90e2" }}>
              HUMAN
            </div>
          </div>
          <div style={styles.divider} />
          <div style={styles.half}>
            <div style={{ fontSize: 48 }}>🤖</div>
            <div style={{ fontSize: 20, fontWeight: 600, color: "#4E83C3" }}>
              GPT-4o
            </div>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          variants={listContainerVariantsMemo}
          initial="hidden"
          animate="show"
          style={styles.wrapperRight}
        >
          <div style={styles.wrapperTitle}>GPT-4o Capabilities</div>
          <div style={styles.stackRight}>
            {rightMetrics.map((m, idx) => (
              <motion.div
                key={`r-${idx}`}
                variants={rightItemVariantsMemo}
                {...floatAnim}
                whileHover={{ scale: 1.05, rotate: 1.5 }}
                whileTap={{ scale: 0.98 }}
                style={styles.cardRight(m.color)}
              >
                <div style={styles.metricTitleRight}>{m.title}</div>
                {m.sub && <div style={styles.metricSubRight}>{m.sub}</div>}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
