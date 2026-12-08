import { FormEvent, useState } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const fieldClass =
  'mt-1 block w-full rounded-none border-0 border-b border-hair bg-transparent px-0 py-2 text-ink placeholder:text-faint focus:border-ink focus:outline-none focus:ring-0';

/** Posts to the Netlify form declared in index.html ("contact"). */
export const ContactForm = () => {
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');

    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => body.append(key, String(value)));

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <form
      name='contact'
      method='POST'
      data-netlify='true'
      netlify-honeypot='bot-field'
      onSubmit={handleSubmit}
      className='mt-10 space-y-6'
    >
      <input type='hidden' name='form-name' value='contact' />
      <p hidden>
        <label>
          Leave this empty: <input name='bot-field' />
        </label>
      </p>

      <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
        <label className='block text-meta text-ink'>
          Name
          <input
            name='name'
            required
            autoComplete='name'
            className={fieldClass}
          />
        </label>
        <label className='block text-meta text-ink'>
          Email
          <input
            name='email'
            type='email'
            required
            autoComplete='email'
            className={fieldClass}
          />
        </label>
      </div>
      <label className='block text-meta text-ink'>
        Message
        <textarea
          name='message'
          required
          rows={4}
          className={`${fieldClass} resize-y`}
        />
      </label>

      <div className='flex items-center gap-5'>
        <button
          type='submit'
          disabled={status === 'sending'}
          className='rounded-[3px] bg-ink px-4 py-2 text-meta font-medium text-paper transition-opacity hover:opacity-80 disabled:opacity-50'
        >
          {status === 'sending' ? 'Sending…' : 'Send'}
        </button>
        <p role='status' className='text-meta text-muted'>
          {status === 'sent' && 'Thanks, it’s on its way.'}
          {status === 'error' && 'That didn’t go through. LinkedIn works too.'}
        </p>
      </div>
    </form>
  );
};
