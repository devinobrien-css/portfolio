import { useSEO, pageSEO } from '../../hooks/useSEO';
import { Intro } from './Intro';
import { Work } from './Work';
import { Sites } from './Sites';
import { Code } from './Code';
import { Education } from './Education';
import { Contact } from './Contact';

export const Landing = () => {
  useSEO({
    ...pageSEO.home,
    url: 'https://devinobrien.netlify.app/',
    locale: 'en_US',
    alternateLocales: [],
  });

  return (
    <>
      <Intro />
      <div className='space-y-24 print:space-y-8'>
        <Work />
        <Sites />
        <Code />
        <Education />
        <Contact />
      </div>
    </>
  );
};
