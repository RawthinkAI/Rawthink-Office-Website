import Meta from '../components/Meta';
import PageShell from '../components/PageShell';
import SectionTitle from '../components/SectionTitle';
import Reveal from '../components/Reveal';

const blocks = [
  {
    title: 'AI Consulting & Automation',
    text: 'Workflow mapping, automation planning, prompt-layer thinking, and practical AI integration for operations, support, and internal systems.',
  },
  {
    title: 'Web Development',
    text: 'Landing pages, multi-page business sites, portfolio sites, conversion pages, and web platforms built for speed, usability, and SEO.',
  },
  {
    title: 'App Development',
    text: 'App interfaces and product flows for startups, business utilities, and scalable digital products with clean interaction logic.',
  },
  {
    title: 'UI/UX design',
    text: 'Wireframes, interface systems, interaction patterns, and visual consistency that improve both perception and actual product usability.',
  },
  {
    title: 'Brand-ready digital presentation',
    text: 'Polished online experiences that communicate professionalism clearly across pages, structure, copy blocks, and visual hierarchy.',
  },
  {
    title: 'Enterprise solutions with AI',
    text: 'Flexible digital support for organizations that need modernized systems, cleaner processes, and more intelligent customer or team experiences.',
  },
];

export default function Services() {
  return (
    <PageShell variant="services">
      <Meta
        title="Rawthink AI | Services"
        description="Explore services by Rawthink AI including AI automation, web development, app development, UI/UX, and enterprise solutions."
      />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionTitle
          eyebrow="Services"
          title="Built for growth, clarity, and real business use."
          description="Each service block is designed to be easy to expand later with case studies, pricing models, FAQs, and project examples."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {blocks.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06}>
              <div className="group rounded-[30px] border border-white/10 bg-white/5 p-7 shadow-glow transition duration-300 hover:-translate-y-2 hover:border-brand/30 hover:bg-white/10 card-hover">
                <div className="mb-5 inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-accent">
                  Service {i + 1}
                </div>
                <h3 className="text-2xl font-semibold">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-text/72">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
