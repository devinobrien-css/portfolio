import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Rule } from './Rule';
import { enterStep } from './motion';

/** Page links, or a section of the home page when `section` is set. */
const navItems = [
  { label: 'Work', to: '/#work', section: 'work' },
  { label: 'Projects', to: '/projects' },
  { label: 'Skills', to: '/skills' },
  { label: 'Contact', to: '/#contact', section: 'contact' },
];

/** Home-page sections, in page order, that the nav can mark as current. */
const homeSections = ['work', 'sites', 'code', 'education', 'contact'];

/** True once the page has scrolled a little; the header then tightens. */
const useScrolled = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return scrolled;
};

/**
 * The home-page section crossing a band just above the middle of the
 * window, or null above the first one.
 */
const useCurrentSection = (enabled: boolean) => {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) {
      setCurrent(null);
      return;
    }
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) =>
          e.isIntersecting
            ? visible.add(e.target.id)
            : visible.delete(e.target.id),
        );
        setCurrent(homeSections.find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );
    homeSections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [enabled]);

  return current;
};

/** Rendered once by the layout, so its entrance only plays on first load. */
export const Header = () => {
  const { pathname } = useLocation();
  const scrolled = useScrolled();
  const current = useCurrentSection(pathname === '/');

  return (
    <header
      className={`site-header sticky top-0 z-40 flex items-baseline justify-between gap-6 bg-paper/95 backdrop-blur-sm motion-safe:transition-[padding] motion-safe:duration-200 print:static print:bg-transparent print:pb-1 print:pt-0 print:backdrop-blur-none ${
        scrolled ? 'py-3.5' : 'py-6'
      }`}
    >
      {/* On paper this is the résumé's name line, so it leads the page. */}
      <Link
        to='/'
        unstable_viewTransition
        style={enterStep(0)}
        className='enter shrink-0 whitespace-nowrap font-medium tracking-tight print:text-[2.4rem] print:leading-tight'
      >
        Devin O&apos;Brien
      </Link>
      <nav aria-label='Main' style={enterStep(1)} className='enter'>
        <ul className='flex gap-4 text-meta sm:gap-7'>
          {navItems.map((item) => {
            const active = item.section
              ? pathname === '/' && current === item.section
              : pathname === item.to;
            return (
              <li key={item.label}>
                <Link
                  to={item.to}
                  unstable_viewTransition
                  aria-current={
                    active ? (item.section ? 'location' : 'page') : undefined
                  }
                  className={
                    active
                      ? 'text-ink transition-colors duration-150'
                      : 'muted-link'
                  }
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <Rule position='bottom' step={0} />
    </header>
  );
};
