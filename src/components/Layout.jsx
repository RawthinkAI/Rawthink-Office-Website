import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
];

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-base text-text">
      <div className="pointer-events-none fixed inset-0 bg-grid bg-[size:48px_48px] opacity-[0.05]" />
      <div className="pointer-events-none fixed inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,rgba(132,167,255,0.18),transparent_60%)]" />

      <header className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl bg-base/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5 text-lg font-bold text-brand shadow-glow">
              R
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.22em] text-text/60">RAWTHINK AI</p>
              <p className="text-xs text-soft/80">Intelligent digital experiences</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm transition duration-300 ${
                    isActive
                      ? 'bg-black text-white font-bold shadow-lg'
                      : 'text-text/75 hover:bg-black/10 hover:text-black'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <motion.a
            href="/contact"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-full border border-brand/30 bg-brand px-4 py-2 text-sm font-semibold text-base shadow-glow"
          >
            Start a project
          </motion.a>
        </div>
      </header>

      <main>{children}</main>

      <footer className="border-t border-white/10 mt-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold">Rawthink AI</h3>
            <p className="mt-3 max-w-sm text-sm leading-7 text-text/70">
              AI-first design, websites, apps, automation, and digital systems built with clarity,
              speed, and business focus.
            </p>
          </div>
          <div>
            <h4 className="font-semibold">Pages</h4>
            <div className="mt-3 flex flex-col gap-2 text-sm text-text/70">
              {navItems.map((item) => (
                <Link key={item.to} to={item.to} className="hover:text-text">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold">SEO checklist</h4>
            <p className="mt-3 text-sm leading-7 text-text/70">
              Update canonical URLs, social links, contact email, analytics, and deploy on your
              final domain before launch.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
