import { Section } from '../../components/Section';

const degrees = [
  {
    year: '2024',
    degree: 'M.S. Computer Science',
    detail: 'Focus on AI and machine learning. GPA 3.8.',
  },
  {
    year: '2022',
    degree: 'B.S. Computer Science',
    detail: 'Software engineering track. GPA 3.6.',
  },
];

export const Education = () => {
  return (
    <Section id='education' label='Education'>
      <ul>
        {degrees.map((d) => (
          <li
            key={d.degree}
            className='grid grid-cols-1 gap-x-5 border-b border-rule py-5 first:pt-0 last:border-b-0 sm:grid-cols-[6rem_1fr]'
          >
            <p className='mb-1 font-mono text-meta text-faint sm:mb-0 sm:pt-px'>
              {d.year}
            </p>
            <div>
              <h3>
                <span className='font-medium'>{d.degree}</span>
                <span className='text-muted'>, University at Albany, SUNY</span>
              </h3>
              <p className='mt-1 text-muted'>{d.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};
