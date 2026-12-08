import { useEffect } from 'react';
import { Section } from '../../components/Section';
import { employers } from '../../data/employers';
import { Employer } from '../../types/Employer';
import { useHoverPreview } from '../../components/useHoverPreview';

/** "2022 - 2024" -> "2022–24", "Present" -> "Now". */
const formatTimeline = (timeline: string) =>
  timeline
    .replace(/(\d{4}) - (\d{2})(\d{2})/, '$1–$3')
    .replace(' - Present', '–now')
    .replace(/^Present$/, 'Now');

/** Lead line, then the rest of the bullets and the stack behind "More". */
const RoleDetails = ({ employer }: { employer: Employer }) => {
  const [lead, ...rest] = employer.bulletPoints ?? [];
  const stack = employer.skills?.map((s) => s.name).join(', ');

  return (
    <>
      {lead && <p className='mt-3 text-muted'>{lead}</p>}
      {(rest.length > 0 || stack) && (
        <details className='group mt-3'>
          <summary className='muted-link flex w-fit cursor-pointer list-none items-center gap-1.5 text-meta [&::-webkit-details-marker]:hidden'>
            {/* "+" turns to "×" as the details open. */}
            <span
              aria-hidden
              className='inline-block w-[1ch] text-center font-mono leading-none group-open:rotate-45 motion-safe:transition-transform motion-safe:duration-200'
            >
              +
            </span>
            <span className='group-open:hidden'>More</span>
            <span className='hidden group-open:inline'>Less</span>
          </summary>
          <ul className='mt-3 list-disc space-y-2 pl-4 text-muted marker:text-rule'>
            {rest.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {stack && <p className='mt-3 text-meta text-faint'>{stack}</p>}
        </details>
      )}
    </>
  );
};

const EmployerName = ({ name, link }: Pick<Employer, 'name' | 'link'>) =>
  link ? (
    <a href={link} className='link ext'>
      {name}
    </a>
  ) : (
    <>{name}</>
  );

/**
 * A client engagement placed through the parent employer, shown inside the
 * parent's entry so it doesn't read as a separate short job.
 */
const ClientProject = ({ client }: { client: Employer }) => (
  <div className='mt-6 border-l border-rule pl-5'>
    <h4>
      <span className='text-muted'>Client: </span>
      <EmployerName name={client.name} link={client.link} />
    </h4>
    <p className='text-meta text-faint'>
      <span className='font-mono'>{formatTimeline(client.timeline)}</span>
      {client.location && ` · ${client.location}`}
    </p>
    <RoleDetails employer={client} />
  </div>
);

const Role = ({
  employer,
  clients,
}: {
  employer: Employer;
  clients: Employer[];
}) => {
  const { name, title, timeline, location, link } = employer;
  const { bind, preview } = useHoverPreview(employer.preview);

  return (
    <li
      {...bind}
      className='grid grid-cols-1 gap-x-5 border-b border-rule py-6 first:pt-0 last:border-b-0 sm:grid-cols-[6rem_1fr]'
    >
      <p className='mb-1 font-mono text-meta text-faint sm:mb-0 sm:pt-px'>
        {formatTimeline(timeline)}
      </p>
      <div className='max-w-measure'>
        <h3>
          <span className='font-medium'>{title}</span>
          <span className='text-muted'>, </span>
          <EmployerName name={name} link={link} />
        </h3>
        {location && <p className='text-meta text-faint'>{location}</p>}
        <RoleDetails employer={employer} />
        {clients.map((client) => (
          <ClientProject key={client.name} client={client} />
        ))}
      </div>
      {preview}
    </li>
  );
};

/**
 * Printing the page should give the full résumé, so open every role's
 * details for the print and put them back afterwards.
 */
const useOpenDetailsForPrint = () => {
  useEffect(() => {
    let reopened: HTMLDetailsElement[] = [];
    const before = () => {
      reopened = Array.from(
        document.querySelectorAll<HTMLDetailsElement>(
          '#work details:not([open])',
        ),
      );
      reopened.forEach((d) => (d.open = true));
    };
    const after = () => {
      reopened.forEach((d) => (d.open = false));
      reopened = [];
    };
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => {
      window.removeEventListener('beforeprint', before);
      window.removeEventListener('afterprint', after);
    };
  }, []);
};

export const Work = () => {
  useOpenDetailsForPrint();

  return (
    <Section id='work' label='Work' enter={5}>
      <ol>
        {employers
          .filter((e) => !e.via)
          .map((employer) => (
            <Role
              key={employer.name}
              employer={employer}
              clients={employers.filter((e) => e.via === employer.name)}
            />
          ))}
      </ol>
    </Section>
  );
};
