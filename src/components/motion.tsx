import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  type Transition,
} from 'motion/react';
import {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
  RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

export const EASE_ENTRANCE = [0.22, 1, 0.36, 1] as const;
export const EASE_HOVER = 'easeOut' as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some' as const,
  margin: '40px 0px 40px 0px',
};

export function useMotionSettings() {
  const reducedMotion = Boolean(useReducedMotion());
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return {
    reducedMotion,
    isMobile,
    durationScale: reducedMotion ? 0.25 : isMobile ? 0.8 : 1,
    travel: reducedMotion ? 0 : isMobile ? 14 : 22,
    staggerStep: reducedMotion ? 0 : isMobile ? 0.08 : 0.1,
    enableAmbient: !reducedMotion && !isMobile,
    enableHover: !reducedMotion && !isMobile,
  };
}

export function MotionProvider({children}: {children: ReactNode}) {
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const el = document.querySelector(hash);
      if (!el) return;
      e.preventDefault();
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({behavior: prefersReduced ? 'auto' : 'smooth', block: 'start'});
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function ScrollProgressBar() {
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });
  const reducedMotion = Boolean(useReducedMotion());

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[#C89B3C]"
      style={{scaleX}}
    />
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
  immediate?: boolean;
  scaleFrom?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.7,
  distance,
  immediate = false,
  scaleFrom,
}: RevealProps) {
  const {reducedMotion, travel, durationScale} = useMotionSettings();
  const y = reducedMotion ? 0 : (distance ?? travel);
  const actualDuration = reducedMotion ? 0.18 : duration * durationScale;
  const actualDelay = reducedMotion ? 0 : delay;

  const initialState: Record<string, number> = {opacity: 0, y};
  const targetState: Record<string, number> = {opacity: 1, y: 0};

  if (scaleFrom !== undefined && !reducedMotion) {
    initialState.scale = scaleFrom;
    targetState.scale = 1;
  }

  const transition: Transition = {
    duration: actualDuration,
    delay: actualDelay,
    ease: EASE_ENTRANCE,
  };

  if (immediate) {
    return (
      <motion.div
        initial={initialState}
        animate={targetState}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initialState}
      whileInView={targetState}
      viewport={VIEWPORT_ONCE}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface LineMaskTextProps {
  text: string;
  className?: string;
  delay?: number;
  lineDelay?: number;
  duration?: number;
}

export function LineMaskText({
  text,
  className,
  delay = 0.12,
  lineDelay = 0.11,
  duration = 0.72,
}: LineMaskTextProps) {
  const {reducedMotion, durationScale} = useMotionSettings();
  const words = text.split(' ');
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [lineMap, setLineMap] = useState<number[]>(() => words.map(() => 0));

  useLayoutEffect(() => {
    if (reducedMotion) return;
    const computeLines = () => {
      const tops: number[] = [];
      const nextMap: number[] = [];
      words.forEach((_, idx) => {
        const el = wordRefs.current[idx];
        if (!el) {
          nextMap.push(0);
          return;
        }
        const top = Math.round(el.offsetTop);
        let lineIdx = tops.findIndex((t) => Math.abs(t - top) < 8);
        if (lineIdx === -1) {
          tops.push(top);
          lineIdx = tops.length - 1;
        }
        nextMap.push(lineIdx);
      });
      setLineMap(nextMap);
    };

    computeLines();
    window.addEventListener('resize', computeLines);
    return () => window.removeEventListener('resize', computeLines);
  }, [text, reducedMotion]);

  if (reducedMotion) {
    return (
      <motion.span
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{duration: 0.2}}
        className={className}
      >
        {text}
      </motion.span>
    );
  }

  return (
    <span className={className}>
      {words.map((word, idx) => {
        const lineIndex = lineMap[idx] ?? 0;
        return (
          <span key={`${word}-${idx}`}>
            <span
              ref={(el) => {
                wordRefs.current[idx] = el;
              }}
              className="inline-block overflow-hidden align-bottom py-[0.06em] -my-[0.06em]"
            >
              <motion.span
                className="inline-block"
                initial={{y: '110%', opacity: 0.001}}
                animate={{y: '0%', opacity: 1}}
                transition={{
                  duration: duration * durationScale,
                  delay: delay + lineIndex * lineDelay,
                  ease: EASE_ENTRANCE,
                }}
              >
                {word}
              </motion.span>
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </span>
  );
}

interface LineDrawProps {
  className?: string;
  duration?: number;
  delay?: number;
  immediate?: boolean;
}

export function LineDraw({
  className,
  duration = 0.9,
  delay = 0.1,
  immediate = false,
}: LineDrawProps) {
  const {reducedMotion, durationScale} = useMotionSettings();

  if (reducedMotion) {
    return <div aria-hidden="true" className={className} />;
  }

  const transition: Transition = {
    duration: duration * durationScale,
    delay,
    ease: EASE_ENTRANCE,
  };

  if (immediate) {
    return (
      <motion.div
        aria-hidden="true"
        initial={{scaleX: 0}}
        animate={{scaleX: 1}}
        transition={transition}
        style={{originX: 0}}
        className={className}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{scaleX: 0}}
      whileInView={{scaleX: 1}}
      viewport={VIEWPORT_ONCE}
      transition={transition}
      style={{originX: 0}}
      className={className}
    />
  );
}

export function ProcessTrackLine({
  containerRef,
  className,
}: {
  containerRef: RefObject<HTMLDivElement | null>;
  className?: string;
}) {
  const {reducedMotion} = useMotionSettings();
  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start 88%', 'center 52%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  if (reducedMotion) {
    return <div aria-hidden="true" className={className} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{scaleX: smoothProgress, originX: 0}}
      className={className}
    />
  );
}

interface HoverCardProps {
  children: ReactNode;
  className?: string;
  theme?: 'light' | 'dark';
  delay?: number;
  duration?: number;
  as?: 'div' | 'article';
}

export function HoverCard({
  children,
  className,
  theme = 'light',
  delay = 0,
  duration = 0.7,
  as = 'div',
}: HoverCardProps) {
  const {reducedMotion, travel, durationScale, enableHover} = useMotionSettings();
  const Component = as === 'article' ? motion.article : motion.div;

  const hoverEffect = enableHover
    ? {
        y: -4,
        borderColor: 'rgba(200, 155, 60, 0.55)',
        boxShadow:
          theme === 'light'
            ? '0 14px 30px -12px rgba(15, 23, 42, 0.14)'
            : '0 14px 30px -12px rgba(11, 17, 32, 0.6)',
        transition: {duration: 0.28, ease: EASE_HOVER},
      }
    : undefined;

  return (
    <Component
      initial={{opacity: 0, y: reducedMotion ? 0 : travel}}
      whileInView={{opacity: 1, y: 0}}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: reducedMotion ? 0.18 : duration * durationScale,
        delay: reducedMotion ? 0 : delay,
        ease: EASE_ENTRANCE,
      }}
      whileHover={hoverEffect}
      className={className}
    >
      {children}
    </Component>
  );
}

export function MotionArrow({
  children,
  className,
  distance = 4,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
}) {
  const {enableHover} = useMotionSettings();

  return (
    <motion.span
      className={`inline-flex shrink-0 ${className ?? ''}`}
      variants={
        enableHover
          ? {
              rest: {x: 0},
              hover: {x: distance, transition: {duration: 0.25, ease: EASE_HOVER}},
            }
          : undefined
      }
    >
      {children}
    </motion.span>
  );
}

function HeroShineOverlay() {
  const {reducedMotion, isMobile} = useMotionSettings();
  if (reducedMotion || isMobile) return null;

  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#F8FAFC]/35 to-transparent"
      initial={{x: '-140%'}}
      animate={{x: '320%'}}
      transition={{duration: 0.85, delay: 1.15, ease: EASE_ENTRANCE}}
    />
  );
}

type PrimaryCtaButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  heroShine?: boolean;
  pulseOnView?: boolean;
};

export function PrimaryCtaButton({
  children,
  className = '',
  heroShine = false,
  pulseOnView = false,
  ...rest
}: PrimaryCtaButtonProps) {
  const {enableHover, reducedMotion, enableAmbient} = useMotionSettings();
  const [hasPulsed, setHasPulsed] = useState(false);

  const shouldPulse = pulseOnView && enableAmbient && !hasPulsed;

  return (
    <motion.button
      initial="rest"
      whileHover={
        enableHover
          ? {
              y: -2,
              boxShadow: '0 10px 26px -6px rgba(200, 155, 60, 0.42)',
              transition: {duration: 0.28, ease: EASE_HOVER},
            }
          : 'hover'
      }
      whileTap={reducedMotion ? undefined : {scale: 0.98}}
      whileInView={
        shouldPulse
          ? {
              boxShadow: [
                '0 0 0 0 rgba(200, 155, 60, 0)',
                '0 0 22px 2px rgba(200, 155, 60, 0.34)',
                '0 0 0 0 rgba(200, 155, 60, 0)',
              ],
              transition: {duration: 2.4, repeat: 2, ease: 'easeInOut'},
            }
          : undefined
      }
      viewport={VIEWPORT_ONCE}
      onViewportEnter={() => {
        if (pulseOnView) setTimeout(() => setHasPulsed(true), 7500);
      }}
      className={`relative overflow-hidden ${className}`}
      {...(rest as Record<string, unknown>)}
    >
      {heroShine && <HeroShineOverlay />}
      {children}
    </motion.button>
  );
}

type PrimaryCtaLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  pulseOnView?: boolean;
};

export function PrimaryCtaLink({
  children,
  className = '',
  pulseOnView = false,
  ...rest
}: PrimaryCtaLinkProps) {
  const {enableHover, reducedMotion, enableAmbient} = useMotionSettings();

  return (
    <motion.a
      initial="rest"
      whileHover={
        enableHover
          ? {
              y: -2,
              boxShadow: '0 10px 26px -6px rgba(200, 155, 60, 0.42)',
              transition: {duration: 0.28, ease: EASE_HOVER},
            }
          : 'hover'
      }
      whileTap={reducedMotion ? undefined : {scale: 0.98}}
      whileInView={
        pulseOnView && enableAmbient
          ? {
              boxShadow: [
                '0 0 0 0 rgba(200, 155, 60, 0)',
                '0 0 22px 2px rgba(200, 155, 60, 0.32)',
                '0 0 0 0 rgba(200, 155, 60, 0)',
              ],
              transition: {duration: 2.4, repeat: 2, ease: 'easeInOut'},
            }
          : undefined
      }
      viewport={VIEWPORT_ONCE}
      className={`relative overflow-hidden ${className}`}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </motion.a>
  );
}

type SecondaryCtaButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export function SecondaryCtaButton({
  children,
  className = '',
  ...rest
}: SecondaryCtaButtonProps) {
  const {enableHover, reducedMotion} = useMotionSettings();

  return (
    <motion.button
      initial="rest"
      whileHover={
        enableHover
          ? {
              y: -1.5,
              borderColor: '#C89B3C',
              backgroundColor: 'rgba(200, 155, 60, 0.08)',
              transition: {duration: 0.28, ease: EASE_HOVER},
            }
          : 'hover'
      }
      whileTap={reducedMotion ? undefined : {scale: 0.98}}
      className={className}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </motion.button>
  );
}

type SecondaryCtaLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
};

export function SecondaryCtaLink({
  children,
  className = '',
  ...rest
}: SecondaryCtaLinkProps) {
  const {enableHover, reducedMotion} = useMotionSettings();

  return (
    <motion.a
      initial="rest"
      whileHover={
        enableHover
          ? {
              y: -1.5,
              borderColor: '#C89B3C',
              backgroundColor: 'rgba(200, 155, 60, 0.08)',
              transition: {duration: 0.28, ease: EASE_HOVER},
            }
          : 'hover'
      }
      whileTap={reducedMotion ? undefined : {scale: 0.98}}
      className={className}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </motion.a>
  );
}

export function ActionCtaButton({
  children,
  className = '',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {children: ReactNode}) {
  const {enableHover, reducedMotion} = useMotionSettings();

  return (
    <motion.button
      initial="rest"
      whileHover={
        enableHover
          ? {
              y: -1,
              transition: {duration: 0.25, ease: EASE_HOVER},
            }
          : 'hover'
      }
      whileTap={reducedMotion ? undefined : {scale: 0.98}}
      className={className}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </motion.button>
  );
}

export function ActionCtaLink({
  children,
  className = '',
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & {children: ReactNode}) {
  const {enableHover, reducedMotion} = useMotionSettings();

  return (
    <motion.a
      initial="rest"
      whileHover={
        enableHover
          ? {
              y: -1,
              transition: {duration: 0.25, ease: EASE_HOVER},
            }
          : 'hover'
      }
      whileTap={reducedMotion ? undefined : {scale: 0.98}}
      className={className}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </motion.a>
  );
}

export function AnimatedCheck({
  className = 'h-4 w-4',
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  const {reducedMotion, durationScale} = useMotionSettings();

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <motion.path
        d="M20 6 9 17l-5-5"
        initial={reducedMotion ? {pathLength: 1, opacity: 1} : {pathLength: 0, opacity: 0}}
        whileInView={{pathLength: 1, opacity: 1}}
        viewport={VIEWPORT_ONCE}
        transition={{
          duration: reducedMotion ? 0.1 : 0.38 * durationScale,
          delay: reducedMotion ? 0 : delay,
          ease: EASE_ENTRANCE,
        }}
      />
    </svg>
  );
}

export function CountUpText({text}: {text: string}) {
  const {reducedMotion} = useMotionSettings();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, {once: true, amount: 'some'});
  const match = text.match(/(\d+)\+/);
  const targetNum = match ? parseInt(match[1], 10) : null;
  const [displayNum, setDisplayNum] = useState<number>(targetNum ?? 0);

  useEffect(() => {
    if (!inView || targetNum === null || reducedMotion) {
      if (targetNum !== null) setDisplayNum(targetNum);
      return;
    }
    setDisplayNum(0);
    const controls = animate(0, targetNum, {
      duration: 1.4,
      ease: EASE_ENTRANCE,
      onUpdate: (latest) => setDisplayNum(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, targetNum, reducedMotion]);

  if (targetNum === null || !match) {
    return <span>{text}</span>;
  }

  const index = match.index ?? 0;
  const before = text.slice(0, index);
  const after = text.slice(index + match[0].length);

  return (
    <span ref={ref}>
      {before}
      <span className="tabular-nums">{displayNum}+</span>
      {after}
    </span>
  );
}

export function HeroPortraitMotion({
  children,
  mode,
  withAmbientGlow = false,
  className = '',
}: {
  children: ReactNode;
  mode: 'hero' | 'scroll';
  withAmbientGlow?: boolean;
  className?: string;
}) {
  const {reducedMotion, travel, durationScale, enableAmbient} = useMotionSettings();

  const initial = reducedMotion
    ? {opacity: 0}
    : {opacity: 0, y: travel, scale: 0.98};
  const target = {opacity: 1, y: 0, scale: 1};
  const transition: Transition = {
    duration: reducedMotion ? 0.2 : 0.8 * durationScale,
    delay: mode === 'hero' && !reducedMotion ? 0.42 : 0.08,
    ease: EASE_ENTRANCE,
  };

  return (
    <div className="relative h-full">
      {withAmbientGlow && enableAmbient && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-2xl"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(200, 155, 60, 0.16) 0%, rgba(200, 155, 60, 0.04) 48%, transparent 72%)',
          }}
          initial={{opacity: 0}}
          animate={{
            opacity: [0.35, 0.72, 0.35],
            scale: [0.98, 1.02, 0.98],
          }}
          transition={{
            opacity: {duration: 12, delay: 1.2, repeat: Infinity, ease: 'easeInOut'},
            scale: {duration: 12, delay: 1.2, repeat: Infinity, ease: 'easeInOut'},
          }}
        />
      )}

      <motion.div
        initial={initial}
        animate={mode === 'hero' ? target : undefined}
        whileInView={mode === 'scroll' ? target : undefined}
        viewport={mode === 'scroll' ? VIEWPORT_ONCE : undefined}
        transition={transition}
        className={`relative z-10 ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function HonorMethodFloat({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const {reducedMotion, travel, durationScale, enableAmbient, enableHover} =
    useMotionSettings();

  return (
    <motion.div
      initial={{opacity: 0, y: reducedMotion ? 0 : travel}}
      whileInView={{opacity: 1, y: 0}}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: reducedMotion ? 0.2 : 0.75 * durationScale,
        ease: EASE_ENTRANCE,
      }}
      className={className}
    >
      <motion.div
        animate={
          enableAmbient
            ? {
                y: [0, -6, 0],
                transition: {
                  duration: 6,
                  delay: 0.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }
            : undefined
        }
        whileHover={
          enableHover
            ? {
                rotate: -2,
                boxShadow: '0 24px 48px -12px rgba(11, 17, 32, 0.65)',
                transition: {duration: 0.3, ease: EASE_HOVER},
              }
            : undefined
        }
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function ImageReveal({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const {reducedMotion, durationScale} = useMotionSettings();

  return (
    <motion.div
      initial={reducedMotion ? {opacity: 0} : {opacity: 0, scale: 1.02}}
      whileInView={{opacity: 1, scale: 1}}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: reducedMotion ? 0.18 : 0.75 * durationScale,
        ease: EASE_ENTRANCE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SocialIconMotion({
  children,
  index,
  className = '',
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  index: number;
}) {
  const {reducedMotion, durationScale, enableHover} = useMotionSettings();

  return (
    <motion.a
      initial={{opacity: 0, y: reducedMotion ? 0 : 12}}
      whileInView={{opacity: 1, y: 0}}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: reducedMotion ? 0.15 : 0.55 * durationScale,
        delay: reducedMotion ? 0 : index * 0.07,
        ease: EASE_ENTRANCE,
      }}
      whileHover={
        enableHover
          ? {
              y: -3,
              transition: {duration: 0.25, ease: EASE_HOVER},
            }
          : undefined
      }
      whileTap={reducedMotion ? undefined : {scale: 0.96}}
      className={className}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </motion.a>
  );
}

export function NavbarFade({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const {reducedMotion} = useMotionSettings();

  return (
    <motion.header
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      transition={{duration: reducedMotion ? 0.15 : 0.5, ease: EASE_ENTRANCE}}
      className={className}
    >
      {children}
    </motion.header>
  );
}

export function NavActiveUnderline() {
  const {reducedMotion} = useMotionSettings();

  return (
    <motion.span
      layoutId="navbar-active-underline"
      transition={{
        duration: reducedMotion ? 0.01 : 0.3,
        ease: EASE_ENTRANCE,
      }}
      className="pointer-events-none absolute inset-x-0 -bottom-[2px] h-[2px] bg-[#C89B3C]"
    />
  );
}

export function MobileMenuMotion({
  isOpen,
  children,
}: {
  isOpen: boolean;
  children: ReactNode;
}) {
  const {reducedMotion} = useMotionSettings();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={reducedMotion ? {opacity: 0} : {opacity: 0, y: -8}}
          animate={{opacity: 1, y: 0}}
          exit={reducedMotion ? {opacity: 0} : {opacity: 0, y: -6}}
          transition={{duration: reducedMotion ? 0.12 : 0.24, ease: EASE_ENTRANCE}}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function FaqAnswerMotion({
  isOpen,
  children,
}: {
  isOpen: boolean;
  children: ReactNode;
}) {
  const {reducedMotion} = useMotionSettings();

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={reducedMotion ? {opacity: 0} : {opacity: 0, y: -6}}
          animate={{opacity: 1, y: 0}}
          exit={{opacity: 0}}
          transition={{duration: reducedMotion ? 0.12 : 0.28, ease: EASE_ENTRANCE}}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
