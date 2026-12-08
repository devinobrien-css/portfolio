import { Link } from 'react-router-dom';
import { useSEO } from '../../hooks/useSEO';
import { enterStep } from '../../components/motion';

export const NotFound = () => {
  useSEO({ title: "Page not found | Devin O'Brien", noIndex: true });

  return (
    <div className='pb-24 pt-16 md:pt-28'>
      <div className='grid grid-cols-1 md:grid-cols-12 md:gap-x-8'>
        <div className='max-w-measure md:col-span-9 md:col-start-4'>
          <p
            style={enterStep(2)}
            className='enter font-mono text-meta text-faint'
          >
            404
          </p>
          <h1 style={enterStep(3)} className='enter mt-2 text-title'>
            There&apos;s nothing at this address.
          </h1>
          <p style={enterStep(4)} className='enter mt-6 text-muted'>
            The page may have moved in the redesign. Try the{' '}
            <Link to='/' unstable_viewTransition className='link text-ink'>
              home page
            </Link>{' '}
            or the{' '}
            <Link
              to='/projects'
              unstable_viewTransition
              className='link text-ink'
            >
              list of projects
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
};
