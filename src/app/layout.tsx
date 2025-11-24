import React from 'react';
import { Logo } from '../assets/logo.png';

const Layout = ({ children }) => {
  return (
    <div className='layout'>
      <header className='header'>
        <img src={Logo} alt='Digital Marketing Agency Logo' />
      </header>
      <main>{children}</main>
    </div>
  );
};

export default Layout;