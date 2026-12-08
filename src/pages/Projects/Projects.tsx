import { CSSProperties, useEffect, useMemo, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { ProjectRow } from '../../components/ProjectRow';
import { Rule } from '../../components/Rule';
import { enterStep } from '../../components/motion';
import {
  backend_tags,
  cloud_tags,
  data_tags,
  database_tags,
  design_tags,
  devops_tags,
  frontend_tags,
  projects,
} from '../../data/github_projects';
import { useSEO, pageSEO } from '../../hooks/useSEO';

const categories = [
  { name: 'All', tags: [] as string[] },
  { name: 'Frontend', tags: frontend_tags },
  { name: 'Backend', tags: backend_tags },
  { name: 'Cloud', tags: cloud_tags },
  { name: 'Databases', tags: database_tags },
  { name: 'DevOps', tags: devops_tags },
  { name: 'Styling', tags: design_tags },
  { name: 'Data', tags: data_tags },
].filter(
  // Hide filters that would match nothing.
  (c) =>
    c.tags.length === 0 ||
    projects.some((p) => p.tags.some((t) => c.tags.includes(t))),
);

export const Projects = () => {
  const [params] = useSearchParams();
  // Arriving from the home page's "All projects" link, which grows into this
  // title: skip the title's own entrance so the two don't overlap.
  const { state } = useLocation();
  const morphed = Boolean((state as { morph?: boolean } | null)?.morph);
  const [query, setQuery] = useState(params.get('search') ?? '');
  const [category, setCategory] = useState('All');

  useSEO(pageSEO.projects);

  useEffect(() => {
    const fromUrl = params.get('search');
    if (fromUrl) setQuery(fromUrl);
  }, [params]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const tags = categories.find((c) => c.name === category)?.tags ?? [];

    return projects.filter((p) => {
      const inCategory =
        tags.length === 0 || p.tags.some((t) => tags.includes(t));
      const matches =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return inCategory && matches;
    });
  }, [query, category]);

  return (
    <div className='pt-16 md:pt-28'>
      <div className='grid grid-cols-1 md:grid-cols-12 md:gap-x-8'>
        <div className='max-w-measure md:col-span-9 md:col-start-4'>
          <h1
            style={
              {
                ...enterStep(2),
                viewTransitionName: 'projects-title',
              } as CSSProperties
            }
            className={`w-fit text-title ${morphed ? '' : 'enter'}`}
          >
            Projects
          </h1>
          <p style={enterStep(3)} className='enter mt-4 text-muted'>
            Side projects, open-source tools and sites I&apos;ve built outside
            client work. Everything here has its source on{' '}
            <a
              href='https://github.com/devinobrien-css'
              className='link text-ink'
            >
              GitHub
            </a>
            .
          </p>
        </div>
      </div>

      <div className='relative mt-16 grid grid-cols-1 gap-y-8 pt-6 md:grid-cols-12 md:gap-x-8'>
        <Rule position='top' step={4} strong />
        <div
          style={enterStep(5)}
          className='enter space-y-6 md:sticky md:top-20 md:col-span-3 md:self-start'
        >
          <label className='block text-meta text-muted'>
            <span className='sr-only'>Search projects</span>
            <input
              type='search'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Search'
              className='block w-full rounded-none border-0 border-b border-rule bg-transparent px-0 py-1.5 text-body text-ink placeholder:text-faint focus:border-ink focus:outline-none focus:ring-0'
            />
          </label>
          <ul className='flex flex-wrap gap-x-4 gap-y-1.5 text-meta md:flex-col'>
            {categories.map((c) => (
              <li key={c.name}>
                <button
                  type='button'
                  onClick={() => setCategory(c.name)}
                  aria-pressed={category === c.name}
                  className={
                    category === c.name
                      ? 'text-ink underline decoration-1 underline-offset-[0.2em]'
                      : 'muted-link'
                  }
                >
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div style={enterStep(5)} className='enter md:col-span-9'>
          <p className='mb-5 font-mono text-meta text-faint'>
            {visible.length} of {projects.length}
          </p>
          {visible.length > 0 ? (
            <ul>
              {visible.map((project) => (
                <ProjectRow key={project.title} project={project} />
              ))}
            </ul>
          ) : (
            <p className='text-muted'>Nothing matches that.</p>
          )}
        </div>
      </div>
    </div>
  );
};
