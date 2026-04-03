import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Meta from '../components/Meta';
import PageShell from '../components/PageShell';
import SectionTitle from '../components/SectionTitle';
import Reveal from '../components/Reveal';
import FancyCard from '../components/FancyCard';

const services = [
  {
    title: 'AI strategy & automation',
    text: 'Use AI to reduce manual work, improve workflow speed, and build smarter customer experiences.',
  },
  {
    title: 'Web development',
    text: 'Fast, clean, SEO-ready websites that communicate clearly and convert visitors into leads.',
  },
  {
    title: 'App development',
    text: 'Cross-platform app experiences designed for usability, retention, and scalable growth.',
  },
  {
    title: 'UI/UX design',
    text: 'Interfaces that feel premium, intuitive, and aligned with your product and brand direction.',
  },
];

export default function Home() {
  return (
    <PageShell variant="home">
      <Meta
        title="Rawthink AI | Home"
        description="Rawthink AI creates AI-powered websites, apps, design systems, and enterprise-ready digital experiences."
      />

      <section className="mx-auto grid max-w-7xl gap-14 px-6 pb-20 pt-16 md:grid-cols-[1.1fr_0.9fr] md:pt-24">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-5 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-accent"
          >
            AI-powered innovation studio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.05 }}
            className="max-w-4xl text-5xl font-bold tracking-tight text-text md:text-7xl"
          >
            Building digital experiences that feel human and perform intelligently.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="mt-6 max-w-2xl text-lg leading-8 text-text/72"
          >
            Rawthink AI brings together design, development, AI thinking, and business clarity to
            build websites, products, automations, and enterprise solutions that actually move work
            forward.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link className="rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:bg-accent" to="/contact">
              Work with us
            </Link>
            <Link className="rounded-full border border-gray-300 bg-white px-6 py-3 font-semibold text-text transition hover:bg-gray-50" to="/services">
              Explore services
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2 }}
          className="rounded-[32px] border border-gray-200 bg-white p-6 shadow-md"
        >
          <div className="rounded-[28px] border border-white/10 bg-panel p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ['AI-first', 'Workflows & product thinking'],
                ['Design-led', 'Premium UI/UX systems'],
                ['Build-ready', 'React, apps, business sites'],
                ['SEO-focused', 'Fast, searchable, scalable'],
              ].map(([a, b]) => (
                <div key={a} className="rounded-3xl border border-gray-200 bg-white p-5 transition hover:shadow-md">
                  <p className="text-2xl font-semibold text-text">{a}</p>
                  <p className="mt-2 text-sm leading-6 text-text/70">{b}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-3xl border border-brand/20 bg-brand/10 p-5 text-sm leading-7 text-soft">
              Clean front-end systems, thoughtful interactions, modern animation, and conversion-aware
              layout structure from the first screen to the final call to action.
            </div>
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">
        <Reveal>
          <SectionTitle
            eyebrow="What we do"
            title="Modern digital execution without the mess."
            description="A focused service stack for startups, businesses, and teams that want quality, speed, and strategic thinking in one place."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((item, index) => (
            <FancyCard key={item.title} index={index} {...item} />
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-16 md:grid-cols-3">
        {[
          ['01', 'Clear positioning', 'Your message should be easy to trust and easy to remember.'],
          ['02', 'Useful interaction', 'Animations should guide attention, not distract from content.'],
          ['03', 'Search visibility', 'Technical SEO, speed, semantics, and clean page hierarchy matter.'],
        ].map(([num, title, text], i) => (
          <Reveal key={title} delay={i * 0.08}>
            <div className="rounded-[28px] border border-gray-200 bg-white p-7 shadow-md transition hover:shadow-lg">
              <p className="text-sm font-semibold tracking-[0.22em] text-accent">{num}</p>
              <h3 className="mt-3 text-2xl font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-text/70">{text}</p>
            </div>
          </Reveal>
        ))}
      </section>
    </PageShell>
  );
}
