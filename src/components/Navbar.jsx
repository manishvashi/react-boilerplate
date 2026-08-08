import { useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { NavLink } from 'react-router-dom';
import Logo from '../../public/acme.svg';

const Navbar = () => {
  const [isOpen, setisOpen] = useState(false);

  return (
    <div className='border-b border-gray-300 py-2'>
      <div className='flex justify-between items-center max-w-full px-[3%] flex-wrap'>
        <NavLink to='/'>
          <img
            src={Logo}
            alt='logo'
            width={120}
            height={35}
            className='cursor-pointer'
          />
        </NavLink>
        <button
          onClick={() => setisOpen(!isOpen)}
          className='lg:hidden flex items-center px-3 py-2'
        >
          {isOpen ? (
            <XMarkIcon className='h-6 w-6' aria-hidden='true' />
          ) : (
            <Bars3Icon className='h-6 w-6' aria-hidden='true' />
          )}
        </button>
        <nav
          className={`${
            isOpen ? 'block' : 'hidden'
          } lg:flex lg:items-center lg:w-auto w-full`}
        >
          <ul className='text-base text-gray-600 lg:flex lg:justify-between'>
            <li className='lg:px-5 py-2 hover:text-blue-500 font-semibold'>
              <NavLink to='/about'>About</NavLink>
            </li>
            <li className='lg:px-5 py-2 hover:text-blue-500 font-semibold'>
              <NavLink to='/blog'>Blog</NavLink>
            </li>
            <li className='lg:px-5 py-2 hover:text-blue-500 font-semibold'>
              <NavLink to='/support'>Support</NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
