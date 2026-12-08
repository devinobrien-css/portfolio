import { Section } from '../../components/Section';
import { sites } from '../../data/sites';

const hostname = (url: string) => new URL(url).hostname.replace(/^www\./, '');

export const Sites = () => {
  return (
    <Section id='sites' label='Sites I’ve built'>
      <ul className='grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2'>
        {sites.map((site) => (
          <li key={site.title}>
            <a href={site.url} className='group block'>
              <div className='aspect-[16/10] overflow-hidden border border-rule bg-sunk transition-colors duration-200 group-hover:border-hair'>
                {site.image ? (
                  <img
                    src={site.image}
                    alt={`Screenshot of ${site.title}`}
                    loading='lazy'
                    className='size-full object-cover object-left-top grayscale-[70%] transition-[filter] duration-200 ease-out group-hover:grayscale-0 group-focus-visible:grayscale-0 print:grayscale-0'
                  />
                ) : (
                  <div className='flex size-full items-end p-4 font-mono text-meta text-faint'>
                    {hostname(site.url)}
                  </div>
                )}
              </div>
              <h3 className='ext mt-4 font-medium underline decoration-transparent decoration-1 underline-offset-[0.2em] transition-colors group-hover:decoration-ink'>
                {site.title}
              </h3>
            </a>
            <p className='text-meta text-faint'>{site.kind}</p>
            <p className='mt-2 text-muted'>{site.note}</p>
            <p className='mt-2 text-meta text-faint'>{site.stack.join(', ')}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
};
