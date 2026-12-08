import { CSSProperties, useState } from 'react';
import { Link, unstable_useViewTransitionState } from 'react-router-dom';
import { Section } from '../../components/Section';
import { ProjectRow } from '../../components/ProjectRow';
import { projects } from '../../data/github_projects';

const picks = [
  'GraphQL Query Builder',
  'CDK Infrastructure',
  'Object Detection',
];

export const Code = () => {
  const selected = picks
    .map((title) => projects.find((p) => p.title === title))
    .filter((p): p is (typeof projects)[number] => Boolean(p));

  // This link grows into the Projects page title (see "projects-title" in
  // index.css), but only when it is the link that was clicked; the header's
  // Projects link keeps the plain cross-fade.
  const [clicked, setClicked] = useState(false);
  const transitioning = unstable_useViewTransitionState('/projects');
  const morph = clicked && transitioning;

  return (
    <Section id='code' label='Open source'>
      <ul>
        {selected.map((project) => (
          <ProjectRow key={project.title} project={project} />
        ))}
      </ul>
      <p className='mt-6 print:hidden'>
        <Link
          to='/projects'
          state={{ morph: true }}
          unstable_viewTransition
          onClick={() => setClicked(true)}
          style={
            (morph
              ? { viewTransitionName: 'projects-title' }
              : undefined) as CSSProperties
          }
          className='link inline-block'
        >
          All {projects.length} projects
        </Link>
      </p>
    </Section>
  );
};
