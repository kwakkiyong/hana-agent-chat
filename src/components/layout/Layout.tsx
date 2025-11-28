import { Outlet } from 'react-router-dom';

import { Header } from '@components/layout/Header.tsx';
import { Sidebar } from '@components/layout/Sidebar.tsx';

import { JsxElement } from '@shared/types/commonTypes.ts';

export const Layout = (): JsxElement => {
  return (
    <div className='flex h-screen flex-col bg-gray-50'>
      <Header />
      <div className='flex flex-1 overflow-hidden'>
        <Sidebar />
        <main className='flex-1 overflow-hidden'>
          <Outlet />
        </main>
      </div>
    </div>
  );
};
