
import { useRef } from 'react';
import { motion } from 'framer-motion';
import { PiArrowLeft, PiArrowRight } from 'react-icons/pi';
import {
  PiChartLineUpLight,
  PiGearSixLight,
  PiTargetLight,
  PiBriefcaseLight,
} from 'react-icons/pi';
import Eyebrow from '../ui/Eyebrow';
import SplitLines from '../motion/SplitLines';
import Reveal from '../motion/Reveal';
import './Insights.css';

const PRIORITIES = [
  {
    icon: PiChartLineUpLight,
    category: '01 / Growth',
    title: 'Growth & Expansion',
    description:
      'Identify new markets, unlock opportunities and develop strategies that support sustainable business growth.',
  },
  {
    icon: PiGearSixLight,
    category: '02 / Performance',
    title: 'Operational Excellence',
    description:
      'Strengthen processes, improve efficiency and build operations that deliver measurable results.',
  },
  {
    icon: PiTargetLight,
    category: '03 / Strategy',
    title: 'Strategic Development',
    description:
      'Bring clarity to complex decisions with focused priorities and practical business strategies.',
  },
  {
    icon: PiBriefcaseLight,
    category: '04 / Investment',
    title: 'Investment Readiness',
    description:
      'Prepare your business for funding, investment opportunities and long-term value creation.',
  },
];

const GAP = 16;

export default function Insights() {
  const trackRef = useRef(null);

  const scroll = (dir) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.firstElementChild;
    const step = card
      ? card.getBoundingClientRect().width + GAP
      : 300;

    const max = track.scrollWidth - track.clientWidth;

    if (dir > 0 && track.scrollLeft >= max - 4) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (dir < 0 && track.scrollLeft <= 4) {
      track.scrollTo({ left: max, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: dir * step, behavior: 'smooth' });
    }
  };

  return (
    <section id="business-priorities" className="insights">
      <div className="insights__intro">
        <Eyebrow rule={false}>What We Help Businesses Achieve</Eyebrow>

        <SplitLines
          className="display insights__title"
          delay={0.1}
          lines={['Clarity.', 'Direction.', 'Lasting Growth.']}
        />

        <Reveal as="p" className="lead insights__lead" delay={0.35}>
          Every business faces a different set of challenges. We help
          organisations identify opportunities, make informed decisions
          and build the foundations for sustainable progress.
        </Reveal>

        <Reveal delay={0.45}>
          <a href="/contact" className="circle-link">
            <span className="circle-link__label">Discuss Your Goals</span>
            <span className="circle-link__icon">
              <PiArrowRight />
            </span>
          </a>
        </Reveal>
      </div>

      <div className="insights__rail">
        <Reveal dir="fade" delay={0.3} className="insights__controls">
          <motion.button
            className="round-btn"
            onClick={() => scroll(-1)}
            aria-label="Previous priority"
            whileTap={{ scale: 0.9 }}
          >
            <PiArrowLeft />
          </motion.button>

          <motion.button
            className="round-btn round-btn--gold"
            onClick={() => scroll(1)}
            aria-label="Next priority"
            whileTap={{ scale: 0.9 }}
          >
            <PiArrowRight />
          </motion.button>
        </Reveal>

        <div className="insights__track" ref={trackRef}>
          {PRIORITIES.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={0.2 + index * 0.13}
                className="priority-card"
              >
                <div className="priority-card__top">
                  <Icon className="priority-card__icon" />
                  <span>{item.category}</span>
                </div>

                <div className="priority-card__bottom">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="priority-card__number">
                    0{index + 1}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
