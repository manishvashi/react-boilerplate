// src/pages/NotFound.jsx
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className='min-h-[80vh] flex flex-col items-center justify-center bg-slate-50 px-6 py-24 sm:py-32 lg:px-8'>
      <div className='text-center'>
        {/* Status Code */}
        <p className='text-base font-semibold text-indigo-600 tracking-wide uppercase'>
          Error 404
        </p>

        {/* Main Heading */}
        <h1 className='mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl'>
          Page not found
        </h1>

        {/* Descriptive Text */}
        <p className='mt-6 text-base leading-7 text-slate-600 max-w-md mx-auto'>
          Sorry, we couldn’t find the page you’re looking for. Perhaps the URL
          is misspelled or the page has moved.
        </p>

        {/* Action Buttons */}
        <div className='mt-10 flex items-center justify-center gap-x-6'>
          <Link
            to='/'
            className='rounded-md bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all duration-200'
          >
            Go back home
          </Link>
          <a
            href='/support'
            className='text-sm font-semibold text-slate-900 hover:text-indigo-600 transition-colors duration-200'
          >
            Contact support <span aria-hidden='true'>&rarr;</span>
          </a>
        </div>
      </div>
    </div>
  );
}
