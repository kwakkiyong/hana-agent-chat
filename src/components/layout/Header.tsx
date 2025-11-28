import { useLocation, useNavigate } from 'react-router-dom';

import { PATH } from '@shared/constants/path.ts';
import Logo from '@shared/images/icon/logo.svg?react';
import { JsxElement } from '@shared/types/commonTypes.ts';
import { cn } from '@shared/utils/cn.ts';

export const Header = (): JsxElement => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className='sticky top-0 z-50 w-full border-b bg-white shadow-sm'>
      <div className='container mx-auto flex h-16 items-center px-4'>
        <div className='cursor-pointer items-center' onClick={() => navigate(PATH.agent)}>
          <Logo className='py-1' />
        </div>

        <nav className='flex items-center gap-1'>
          <button
            className={cn(
              'flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
              isActive(PATH.agent)
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900',
            )}
            onClick={() => navigate(PATH.agent)}
          >
            <span>에이전트</span>
          </button>
          <button
            className={cn(
              'flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
              isActive(PATH.chat) ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900',
            )}
            onClick={() => navigate(PATH.chat)}
          >
            <span>채팅</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
