// src/pages/ErrorBoundary.jsx
import { useRouteError, Link } from 'react-router-dom';

export default function ErrorPage() {
  const error = useRouteError();

  // Dynamically pull the exact error text
  const errorMessage =
    error?.statusText ||
    error?.message ||
    'An unexpected system error occurred.';

  return (
    <div className='min-h-[80vh] flex flex-col items-center justify-center bg-slate-50 px-6 py-24 sm:py-32 lg:px-8'>
      <div className='max-w-xl text-center'>
        {/* Warning Icon Graphic */}
        <div className='mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 mb-6'>
          <svg
            className='h-6 w-6 text-red-600'
            fill='none'
            viewBox='0 0 24 24'
            strokeWidth='1.5'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z'
            />
          </svg>
        </div>

        <p className='text-base font-semibold text-red-600 tracking-wide uppercase'>
          Application Error
        </p>

        <h1 className='mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl'>
          Something went wrong
        </h1>

        <p className='mt-4 text-base leading-7 text-slate-600'>
          Our team has been notified. You can try refreshing the page or
          navigating back to safety.
        </p>

        {/* Safe Error Report Output Box */}
        <div className='mt-6 rounded-lg bg-red-50 p-4 border border-red-200/60 text-left'>
          <p className='text-xs font-mono font-semibold text-red-800 uppercase tracking-wider mb-1'>
            Error Details:
          </p>
          <div className='text-sm font-mono text-red-700 break-words whitespace-pre-wrap max-h-32 overflow-y-auto'>
            {errorMessage}
          </div>
        </div>

        {/* Core Actions */}
        <div className='mt-10 flex items-center justify-center gap-x-6'>
          <button
            onClick={() => window.location.reload()}
            className='rounded-md bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 transition-all duration-200'
          >
            Refresh page
          </button>
          <Link
            to='/'
            className='text-sm font-semibold text-indigo-600 hover:text-indigo-500 transition-colors duration-200'
          >
            Return to homepage <span aria-hidden='true'>&rarr;</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
