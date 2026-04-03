import Meta from '../components/Meta';
import PageShell from '../components/PageShell';
import SectionTitle from '../components/SectionTitle';
import Reveal from '../components/Reveal';

export default function About() {
  return (
    <PageShell variant="about">
      <Meta
        title="Rawthink AI | About"
        description="Learn about Rawthink AI, an AI-focused digital company working across web, apps, UI/UX, and enterprise solutions."
      />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionTitle
          eyebrow="About Rawthink AI"
          title= "“Rawthink AI builds intelligent systems that automate business workflows, enhance decision-making, and scale startups globally."
          description="Rawthink AI focuses on creating meaningful digital products and services through a blend of business thinking, modern design, and practical engineering."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-glow">
              <p className="text-base leading-8 text-text/75">
                The idea behind Rawthink AI is simple: technology should feel intelligent without
                becoming confusing. Whether the work is a company website, mobile app, design system,
                AI workflow, or digital transformation support, the goal stays the same — make the
                final product useful, polished, and aligned with real business needs.
              </p>
              <p className="mt-5 text-base leading-8 text-text/75">
                This React version is designed as a strong production-ready starting point. It uses a
                modular structure, responsive layout, smooth transitions, SEO-ready markup, and a
                clean visual system that can grow with your company.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-[32px] border border-brand/20 bg-gradient-to-br from-brand/15 to-accent/10 p-8 shadow-glow">
              <h3 className="text-2xl font-semibold">Core direction</h3>
              <ul className="mt-5 space-y-4 text-sm leading-7 text-text/80">
                <li>AI-enhanced products that solve real business problems</li>
                <li>Thoughtful web and mobile experiences</li>
                <li>UI/UX systems that improve usability and trust</li>
                <li>Enterprise-friendly digital services and scalable structure</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
