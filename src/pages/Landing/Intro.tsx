import { enterStep } from '../../components/motion';

export const Intro = () => {
  return (
    <div className='py-16 md:pb-20 md:pt-24 print:pb-5 print:pt-0'>
      <div className='grid grid-cols-1 md:grid-cols-12 md:gap-x-8'>
        <div className='max-w-measure md:col-span-9 md:col-start-4 md:max-w-[46rem] print:max-w-none'>
          {/* Printed, this block sits under the name as a résumé summary:
           * contact line first, then the intro at body size, without
           * repeating the name. */}
          <p className='mb-4 hidden font-mono text-meta text-muted print:block'>
            devinobrien.netlify.app · github.com/devinobrien-css ·
            linkedin.com/in/obrien-devin
          </p>
          <h1
            style={enterStep(2)}
            className='enter text-title md:text-display print:text-body print:text-ink'
          >
            <span className='print:hidden'>I&apos;m Devin O&apos;Brien, a</span>
            <span className='hidden print:inline'>A</span> software engineer and
            the code founder of{' '}
            <a href='https://meetmaro.com/' className='link'>
              Maro
            </a>
            , a mental health screening platform used by K-12 school districts.
          </h1>
          <p
            style={enterStep(3)}
            className='enter mt-6 max-w-measure text-muted print:mt-1.5 print:max-w-none'
          >
            Before Maro I was a full-stack developer at Troy Web Consulting,
            CDPHP and Jahnel Group, where I built for clients including Warner
            Bros. Discovery. The work spanned healthcare, media and regulatory
            compliance systems.
          </p>
          <p
            style={enterStep(4)}
            className='enter mt-6 flex flex-wrap gap-x-5 gap-y-2 text-muted print:hidden'
          >
            <a href='/devin-obrien-resume.pdf' className='link text-ink'>
              Résumé (PDF)
            </a>
            <a
              href='https://github.com/devinobrien-css'
              className='link ext text-ink'
            >
              GitHub
            </a>
            <a
              href='https://www.linkedin.com/in/obrien-devin/'
              className='link ext text-ink'
            >
              LinkedIn
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};
