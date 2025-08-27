import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AppLayout = () => (
  <>
    <Navbar />
    <main style={{ minHeight: '84vh' }}>
      <Outlet />
    </main>
    <Footer />
  </>
);

export default AppLayout;
