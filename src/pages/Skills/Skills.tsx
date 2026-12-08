import { Section } from '../../components/Section';
import {
  backendFrameworks,
  cloudServices,
  databases,
  frontendFrameworks,
  infrastructure,
  languages,
  styles,
} from '../../data/skills';
import { employers } from '../../data/employers';
import { useSEO, pageSEO } from '../../hooks/useSEO';
import { enterStep } from '../../components/motion';

const groups = [
  { label: 'Languages', items: languages },
  { label: 'Frontend', items: frontendFrameworks },
  { label: 'Backend', items: backendFrameworks },
  { label: 'Databases', items: databases },
  { label: 'Cloud', items: cloudServices },
  { label: 'Infrastructure', items: infrastructure },
  { label: 'Styling', items: styles },
];

/** Skill titles that employers' stacks spell differently. */
const aliases: Record<string, string[]> = {
  'Tailwind CSS': ['Tailwind'],
  'ASP.NET': ['ASP.NET', 'Razor Pages', 'MVC'],
};

/** "Maro for Schools" -> "Maro", "NeuroExed Lab" -> "NeuroExed". */
const employerLabel = (name: string) =>
  name.replace(/ for Schools$/, '').replace(/ Lab$/, '');

/** Employers whose stack includes this skill, most recent first. */
const usedAt = (title: string) => {
  const names = aliases[title] ?? [title];
  return employers
    .filter((e) => e.skills?.some((s) => names.includes(s.name)))
    .map((e) => employerLabel(e.name));
};

export const Skills = () => {
  useSEO(pageSEO.skills);

  return (
    <div className='pt-16 md:pt-28'>
      <div className='grid grid-cols-1 md:grid-cols-12 md:gap-x-8'>
        <div className='max-w-measure md:col-span-9 md:col-start-4'>
          <h1 style={enterStep(2)} className='enter text-title'>
            Skills
          </h1>
          <p style={enterStep(3)} className='enter mt-4 text-muted'>
            The ones I reach for first are TypeScript, React, Node.js,
            PostgreSQL and AWS. Each tool below is listed with where I used it
            at work; the rest I&apos;ve used in projects of my own.
          </p>
        </div>
      </div>

      <div className='mt-16 space-y-10'>
        {groups.map((group, i) => {
          const rated = group.items
            .map((item) => ({ title: item.title, at: usedAt(item.title) }))
            .sort((a, b) => b.at.length - a.at.length);
          const atWork = rated.filter((s) => s.at.length > 0);
          const own = rated.filter((s) => s.at.length === 0);

          return (
            <Section
              key={group.label}
              label={group.label}
              // Only the groups visible on load take part in the entrance.
              enter={i < 4 ? 4 + i : undefined}
            >
              {atWork.length > 0 && (
                <ul className='space-y-1.5'>
                  {atWork.map((skill) => (
                    <li
                      key={skill.title}
                      className='grid grid-cols-1 gap-x-8 sm:grid-cols-[10rem_1fr]'
                    >
                      <span>{skill.title}</span>
                      <span className='text-meta text-faint sm:pt-0.5'>
                        {skill.at.join(', ')}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {own.length > 0 && (
                <p className={`text-muted ${atWork.length > 0 ? 'mt-4' : ''}`}>
                  <span className='text-meta text-faint'>Also </span>
                  {own.map((s) => s.title).join(', ')}
                </p>
              )}
            </Section>
          );
        })}
      </div>
    </div>
  );
};
