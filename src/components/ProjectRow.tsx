import { GithubProject } from '../types/Project';
import { useHoverPreview } from './useHoverPreview';

/** One repository as a plain list row: name, a sentence, stack, links. */
export const ProjectRow = ({ project }: { project: GithubProject }) => {
  const { title, description, tags, github, demo } = project;
  const { bind, preview } = useHoverPreview(project.preview);

  return (
    <li
      {...bind}
      className='grid grid-cols-1 gap-x-8 gap-y-1 border-b border-rule py-5 first:pt-0 last:border-b-0 sm:grid-cols-[1fr_auto]'
    >
      <div className='max-w-measure'>
        <h3 className='font-medium'>
          {github || demo ? (
            <a
              href={github || demo}
              className='ext underline decoration-transparent decoration-1 underline-offset-[0.2em] transition-colors duration-150 hover:decoration-ink'
            >
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
        {description && <p className='mt-1 text-muted'>{description}</p>}
        {tags.length > 0 && (
          <p className='mt-2 text-meta text-faint'>{tags.join(', ')}</p>
        )}
      </div>
      <p className='flex gap-4 text-meta sm:pt-0.5 print:hidden'>
        {github && (
          <a href={github} className='muted-link ext'>
            Source
          </a>
        )}
        {demo && (
          <a href={demo} className='muted-link ext'>
            Live
          </a>
        )}
        {!github && !demo && <span className='text-faint'>Offline</span>}
      </p>
      {preview}
    </li>
  );
};
