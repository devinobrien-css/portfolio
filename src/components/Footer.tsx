import { socials } from '../data/socials';

export const Footer = () => {
  return (
    <footer className='mt-28 flex flex-col gap-3 border-t border-rule py-8 text-meta text-muted sm:flex-row sm:justify-between'>
      <p>&copy; {new Date().getFullYear()} Devin O&apos;Brien</p>
      <ul className='flex gap-5'>
        {socials.map((s) => (
          <li key={s.label}>
            <a href={s.href} className='muted-link ext'>
              {s.label}
            </a>
          </li>
        ))}
        <li>
          <a
            href='https://github.com/devinobrien-css/Portfolio'
            className='muted-link ext'
          >
            Site source
          </a>
        </li>
      </ul>
    </footer>
  );
};
