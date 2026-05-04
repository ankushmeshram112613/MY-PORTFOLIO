"use client";

import { motion } from "framer-motion";

/* â”€â”€ Animated diagonal hatch block â”€â”€ */
function HatchBlock({
  style, delay = 0, angle = 45
}: { style: React.CSSProperties; delay?: number; angle?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, delay }}
      style={{
        position: "absolute",
        background: `repeating-linear-gradient(${angle}deg, #ffffff, #ffffff 1px, transparent 1px, transparent 7px)`,
        pointerEvents: "none",
        ...style,
      }}
    />
  );
}

/* â”€â”€ Corner bracket mark â”€â”€ */
function BracketMark({
  style, rotate = 0, size = 24, delay = 0
}: { style: React.CSSProperties; rotate?: number; size?: number; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 0.2 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      style={{ position: "absolute", width: `${size}px`, height: `${size}px`, borderTop: "1px solid #ffffff", borderLeft: "1px solid #ffffff", transform: `rotate(${rotate}deg)`, pointerEvents: "none", ...style }}
    />
  );
}

/* â”€â”€ Animated line that draws in â”€â”€ */
function DrawLine({
  style, direction = "horizontal", delay = 0
}: { style: React.CSSProperties; direction?: "horizontal" | "vertical"; delay?: number }) {
  const isH = direction === "horizontal";
  return (
    <motion.div
      initial={{ [isH ? "scaleX" : "scaleY"]: 0 }}
      whileInView={{ [isH ? "scaleX" : "scaleY"]: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.5, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ position: "absolute", background: "#ffffff", transformOrigin: isH ? "left" : "top", pointerEvents: "none", ...(isH ? { height: "1px" } : { width: "1px" }), ...style }}
    />
  );
}

/* â”€â”€ Small crosshair SVG â”€â”€ */
function Cross({
  style, size = 24, delay = 0
}: { style: React.CSSProperties; size?: number; delay?: number }) {
  return (
    <motion.svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} initial={{ opacity: 0, rotate: -90 }} whileInView={{ opacity: 0.15, rotate: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay }} style={{ position: "absolute", pointerEvents: "none", ...style }}>
      <line x1={size / 2} y1="0" x2={size / 2} y2={size} stroke="white" strokeWidth="0.5" />
      <line x1="0" y1={size / 2} x2={size} y2={size / 2} stroke="white" strokeWidth="0.5" />
    </motion.svg>
  );
}

/* â”€â”€ Technical label â”€â”€ */
function Label({
  text, style, delay = 0
}: { text: string; style: React.CSSProperties; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 0.15 }} viewport={{ once: true }} transition={{ duration: 1, delay }} style={{ position: "absolute", fontFamily: "'Montserrat', monospace", fontSize: "7px", fontWeight: 300, color: "white", letterSpacing: "0.25em", textTransform: "uppercase", whiteSpace: "nowrap", pointerEvents: "none", ...style }}>
      {text}
    </motion.div>
  );
}

/* â”€â”€ Animated diamond shape â”€â”€ */
function Diamond({
  style, size = 16, filled = false, delay = 0
}: { style: React.CSSProperties; size?: number; filled?: boolean; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0, rotate: 45 }} whileInView={{ opacity: filled ? 0.06 : 0.1, scale: 1, rotate: 45 }} viewport={{ once: true }} transition={{ duration: 0.8, delay }} style={{ position: "absolute", width: `${size}px`, height: `${size}px`, ...(filled ? { background: "white" } : { border: "1px solid #ffffff" }), pointerEvents: "none", ...style }} />
  );
}

/* â”€â”€ Pulsing ring â”€â”€ */
function PulseRing({
  style, size = 60, delay = 0
}: { style: React.CSSProperties; size?: number; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay }} style={{ position: "absolute", pointerEvents: "none", ...style }}>
      <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.08, 0.02, 0.08] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} style={{ width: `${size}px`, height: `${size}px`, borderRadius: "50%", border: "1px solid #ffffff" }} />
    </motion.div>
  );
}

/* â”€â”€ Animated counter / number â”€â”€ */
function BigNumber({
  value, style, delay = 0
}: { value: string; style: React.CSSProperties; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 0.04, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, delay }} style={{ position: "absolute", fontFamily: "'Montserrat'", fontSize: "clamp(80px, 12vw, 180px)", fontWeight: 900, color: "white", lineHeight: 1, pointerEvents: "none", userSelect: "none", ...style }}>
      {value}
    </motion.div>
  );
}

/* â”€â”€ HUD Primitives â”€â”€ */

function HUDRing({ size = 400, delay = 0, opacity = 0.1 }: { size?: number; delay?: number; opacity?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
      animate={{ opacity, scale: 1, rotate: 0 }}
      transition={{ duration: 2, delay, ease: "easeOut" }}
      style={{
        position: "absolute",
        width: size,
        height: size,
        borderRadius: "50%",
        border: "1px dashed #ffffff",
        pointerEvents: "none",
      }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{
          position: "absolute",
          inset: "-10px",
          borderRadius: "50%",
          border: "2px solid transparent",
          borderTopColor: "#ffffff",
          borderBottomColor: "#ffffff",
        }}
      />
    </motion.div>
  );
}

function HUDDataBox({ style, delay = 0 }: { style: React.CSSProperties; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay }}
      style={{
        position: "absolute",
        width: "120px",
        padding: "8px",
        border: "1px solid #ffffff",
        background: "#ffffff",
        pointerEvents: "none",
        ...style,
      }}
    >
      <div style={{ fontSize: "6px", color: "#ffffff", letterSpacing: "2px", marginBottom: "4px" }}>DATA_STREAM</div>
      <div style={{ display: "flex", gap: "2px", alignItems: "flex-end", height: "15px" }}>
        {[40, 70, 30, 90, 50, 80, 20, 60].map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${h}%` }}
            transition={{ duration: 1, delay: delay + i * 0.1, repeat: Infinity, repeatType: "reverse" }}
            style={{ flex: 1, background: "#ffffff" }}
          />
        ))}
      </div>
    </motion.div>
  );
}

function HUDCorner({ style, size = 40, delay = 0 }: { style: React.CSSProperties; size?: number; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.3 }}
      transition={{ duration: 1, delay }}
      style={{
        position: "absolute",
        width: size,
        height: size,
        pointerEvents: "none",
        ...style,
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "1px", background: "white" }} />
      <div style={{ position: "absolute", top: 0, left: 0, width: "1px", height: "100%", background: "white" }} />
      <div style={{ position: "absolute", top: 4, left: 4, width: "4px", height: "4px", background: "white", opacity: 0.5 }} />
    </motion.div>
  );
}

function GridBox({ style, delay = 0, cols = 5, rows = 5 }: { style: React.CSSProperties; delay?: number; cols?: number; rows?: number }) {
  return (
    <motion.svg width={cols * 10} height={rows * 10} viewBox={`0 0 ${cols * 10} ${rows * 10}`} initial={{ opacity: 0 }} whileInView={{ opacity: 0.08 }} viewport={{ once: true }} transition={{ duration: 1, delay }} style={{ position: "absolute", pointerEvents: "none", ...style }}>
      {Array.from({ length: cols + 1 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 10} y1="0" x2={i * 10} y2={rows * 10} stroke="white" strokeWidth="0.5" />
      ))}
      {Array.from({ length: rows + 1 }).map((_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 10} x2={cols * 10} y2={i * 10} stroke="white" strokeWidth="0.5" />
      ))}
    </motion.svg>
  );
}

function Chevrons({ style, delay = 0, count = 3 }: { style: React.CSSProperties; delay?: number; count?: number }) {
  return (
    <motion.svg width={count * 18} height="20" viewBox={`0 0 ${count * 18} 20`} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 0.1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay }} style={{ position: "absolute", pointerEvents: "none", ...style }}>
      {Array.from({ length: count }).map((_, i) => (
        <path key={i} d={`M${i * 18 + 5} 5 L${i * 18 + 10} 10 L${i * 18 + 5} 15`} fill="none" stroke="white" strokeWidth="1.5" />
      ))}
    </motion.svg>
  );
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   SECTION COMPOSITIONS â€” decorations placed OPPOSITE to content
   Heading row: decor on opposite side. Content row: decor on opposite side.
   â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */

export function HeroBackdropDecorations() {
  return (
    <div className="desktop-abs-image" style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
      {/* Central Halo */}
      <HUDRing size={500} opacity={0.08} delay={1} />
      <HUDRing size={460} opacity={0.04} delay={1.2} />
      
      {/* Technical Elements around the halo */}
      <HUDDataBox style={{ top: "20%", left: "15%" }} delay={1.5} />
      <HUDDataBox style={{ bottom: "25%", right: "10%" }} delay={1.8} />
      
      <HUDCorner style={{ top: "15%", left: "10%" }} delay={2} />
      <HUDCorner style={{ bottom: "15%", right: "10%", transform: "rotate(180deg)" }} delay={2.2} />
      
      <Label text="SYSTEM_LOAD_99%" style={{ top: "18%", right: "20%" }} delay={2.4} />
      <Label text="LATENCY_2ms" style={{ bottom: "22%", left: "20%" }} delay={2.5} />
      
      <Cross style={{ top: "40%", left: "10%" }} delay={2.6} />
      <Cross style={{ bottom: "40%", right: "12%" }} delay={2.7} />
      
      <HatchBlock style={{ top: "30%", right: "5%", width: "100px", height: "40px" }} delay={2.8} />
      <HatchBlock style={{ bottom: "35%", left: "8%", width: "80px", height: "30px" }} delay={2.9} angle={-45} />
    </div>
  );
}

export function HeroCenterDecorations() {
  return (
    <div className="desktop-abs-image" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 5 }}>
      {/* Vertical Divider between heading and image */}
      <DrawLine 
        direction="vertical" 
        style={{ left: "45%", top: "20%", height: "60%", opacity: 0.1 }} 
        delay={1.5} 
      />
      
      {/* Scattered Metadata in the center gap */}
      <Label text="COORD_23.25" style={{ left: "46%", top: "25%" }} delay={1.8} />
      <Label text="VEC_77.04" style={{ left: "46%", top: "70%" }} delay={1.9} />
      
      <Cross style={{ left: "45%", top: "45%" }} size={20} delay={2} />
      
      {/* Small hatch patch in the center */}
      <HatchBlock 
        style={{ left: "42%", top: "50%", width: "60px", height: "100px", opacity: 0.05 }} 
        delay={2.2} 
        angle={-45} 
      />
      
      {/* Small Grid Box */}
      <GridBox style={{ left: "40%", top: "15%" }} cols={3} rows={6} delay={2.4} />
      
      {/* Chevrons pointing towards the image */}
      <Chevrons style={{ left: "46%", top: "48%" }} count={3} delay={2.6} />
    </div>
  );
}

/* ABOUT: Heading LEFT â†’ top-RIGHT | Content BOTTOM-RIGHT â†’ bottom-LEFT */
export function AboutDecorations() {
  return (
    <div className="desktop-abs-image">
      <HatchBlock style={{ right: "clamp(60px, 8vw, 140px)", top: "22%", width: "clamp(80px, 10vw, 150px)", height: "clamp(60px, 8vh, 100px)" }} delay={0.6} />
      <BracketMark style={{ right: "clamp(60px, 8vw, 140px)", top: "22%" }} rotate={90} delay={0.7} />
      <DrawLine style={{ right: "clamp(60px, 8vw, 140px)", top: "20%", width: "clamp(100px, 12vw, 180px)" }} delay={0.4} />
      <Cross style={{ right: "clamp(180px, 22vw, 340px)", top: "24%" }} delay={0.9} />
      <Label text="BIO_01" style={{ right: "clamp(60px, 8vw, 140px)", top: "19%" }} delay={1.0} />
      <Diamond style={{ right: "clamp(120px, 14vw, 220px)", top: "30%" }} size={14} delay={1.0} />
      <BigNumber value="01" style={{ left: "clamp(60px, 8vw, 140px)", bottom: "18%" }} delay={0.5} />
      <HatchBlock style={{ left: "clamp(60px, 8vw, 140px)", bottom: "22%", width: "clamp(60px, 8vw, 100px)", height: "clamp(50px, 6vh, 80px)" }} delay={0.8} angle={-45} />
      <PulseRing style={{ left: "clamp(100px, 14vw, 220px)", bottom: "35%" }} size={60} delay={0.8} />
    </div>
  );
}

/* SKILLS: Heading RIGHT â†’ top-LEFT | Content BOTTOM-LEFT â†’ bottom-RIGHT */
export function SkillsDecorations() {
  return (
    <div className="desktop-abs-image">
      <HatchBlock style={{ left: "clamp(60px, 8vw, 140px)", top: "22%", width: "clamp(80px, 10vw, 150px)", height: "clamp(60px, 8vh, 100px)" }} delay={0.6} />
      <BracketMark style={{ left: "clamp(60px, 8vw, 140px)", top: "22%" }} delay={0.7} />
      <DrawLine style={{ left: "clamp(60px, 8vw, 140px)", top: "20%", width: "clamp(100px, 12vw, 180px)" }} delay={0.4} />
      <Cross style={{ left: "clamp(180px, 22vw, 340px)", top: "24%" }} delay={0.9} />
      <Label text="STACK_02" style={{ left: "clamp(60px, 8vw, 140px)", top: "19%" }} delay={1.0} />
      <BigNumber value="02" style={{ right: "clamp(60px, 8vw, 140px)", bottom: "18%" }} delay={0.5} />
      <HatchBlock style={{ right: "clamp(60px, 8vw, 140px)", bottom: "22%", width: "clamp(60px, 8vw, 100px)", height: "clamp(50px, 6vh, 80px)" }} delay={0.8} angle={-45} />
      <Diamond style={{ right: "clamp(120px, 14vw, 220px)", bottom: "30%" }} size={16} delay={1.0} />
      <PulseRing style={{ right: "clamp(100px, 14vw, 220px)", bottom: "40%" }} size={60} delay={0.9} />
    </div>
  );
}

/* EXPERIENCE: Heading LEFT â†’ top-RIGHT | Content BOTTOM-RIGHT â†’ bottom-LEFT */
export function ExperienceDecorations() {
  return (
    <div className="desktop-abs-image">
      <HatchBlock style={{ right: "clamp(60px, 8vw, 140px)", top: "22%", width: "clamp(100px, 12vw, 180px)", height: "clamp(70px, 8vh, 120px)" }} delay={0.7} />
      <BracketMark style={{ right: "clamp(60px, 8vw, 140px)", top: "22%" }} rotate={90} delay={0.8} />
      <DrawLine style={{ right: "clamp(60px, 8vw, 140px)", top: "20%", width: "clamp(120px, 15vw, 220px)" }} delay={0.4} />
      <Cross style={{ right: "clamp(200px, 24vw, 380px)", top: "24%" }} delay={1.0} />
      <Label text="EXP_03" style={{ right: "clamp(60px, 8vw, 140px)", top: "19%" }} delay={1.0} />
      <BigNumber value="03" style={{ left: "clamp(60px, 8vw, 140px)", bottom: "15%" }} delay={0.5} />
      <HatchBlock style={{ left: "clamp(60px, 8vw, 140px)", bottom: "20%", width: "clamp(70px, 8vw, 120px)", height: "clamp(50px, 6vh, 90px)" }} delay={0.9} angle={-45} />
      <PulseRing style={{ left: "clamp(100px, 14vw, 220px)", bottom: "38%" }} size={70} delay={0.9} />
    </div>
  );
}

/* PROJECTS: Heading RIGHT â†’ top-LEFT | Content BOTTOM-LEFT â†’ bottom-RIGHT */
export function ProjectsDecorations() {
  return (
    <div className="desktop-abs-image">
      <HatchBlock style={{ left: "clamp(60px, 8vw, 140px)", top: "18%", width: "clamp(80px, 10vw, 150px)", height: "clamp(60px, 8vh, 100px)" }} delay={0.7} />
      <BracketMark style={{ left: "clamp(60px, 8vw, 140px)", top: "18%" }} delay={0.8} />
      <DrawLine style={{ left: "clamp(60px, 8vw, 140px)", top: "16%", width: "clamp(100px, 12vw, 180px)" }} delay={0.4} />
      <Cross style={{ left: "clamp(180px, 22vw, 340px)", top: "20%" }} delay={1.0} />
      <Label text="PRJ_04" style={{ left: "clamp(60px, 8vw, 140px)", top: "15%" }} delay={1.0} />
      <HatchBlock style={{ right: "clamp(60px, 8vw, 140px)", bottom: "15%", width: "clamp(60px, 8vw, 120px)", height: "clamp(80px, 10vh, 140px)" }} delay={0.9} angle={-45} />
      <Diamond style={{ right: "clamp(120px, 14vw, 220px)", bottom: "22%" }} size={18} delay={1.0} />
      <PulseRing style={{ right: "clamp(100px, 14vw, 220px)", bottom: "30%" }} size={80} delay={0.8} />
    </div>
  );
}

/* CONTACT: Decorations around edges */
export function ContactDecorations() {
  return (
    <div className="desktop-abs-image">
      <BigNumber value="+29" style={{ right: "clamp(40px, 6vw, 100px)", top: "15%" }} delay={0.5} />
      <HatchBlock style={{ right: "clamp(40px, 6vw, 100px)", bottom: "12%", width: "clamp(80px, 10vw, 160px)", height: "clamp(50px, 6vh, 90px)" }} delay={0.7} />
      <DrawLine style={{ right: "clamp(40px, 6vw, 100px)", bottom: "10%", width: "clamp(150px, 20vw, 300px)" }} delay={0.4} />
      <Cross style={{ right: "clamp(100px, 12vw, 180px)", top: "20%" }} delay={1.0} />
      <Label text="MSG_05" style={{ right: "clamp(40px, 6vw, 100px)", bottom: "9%" }} delay={1.0} />
      <PulseRing style={{ right: "clamp(60px, 8vw, 120px)", bottom: "30%" }} size={50} delay={0.9} />
    </div>
  );
}

