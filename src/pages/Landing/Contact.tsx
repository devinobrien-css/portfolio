import { Section } from '../../components/Section';
import { ContactForm } from '../../components/ContactForm';

export const Contact = () => {
  return (
    <Section id='contact' label='Contact'>
      <div className='max-w-measure'>
        <p className='text-muted'>
          The quickest way to reach me is a message on{' '}
          <a
            href='https://www.linkedin.com/in/obrien-devin/'
            className='link text-ink'
          >
            LinkedIn
          </a>
          . Or leave a note here and I&apos;ll write back.
        </p>
        <ContactForm />
      </div>
    </Section>
  );
};
