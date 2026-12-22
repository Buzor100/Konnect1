import React from 'react'
import Header from './Header'
import Footer from './Footer'
import { Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div>
      <Header />
      <div className='min-h-screen'>
        <Outlet />
      </div> 
      <Footer />
    </div>
  );
}
