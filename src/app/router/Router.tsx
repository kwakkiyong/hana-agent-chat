import { createBrowserRouter } from 'react-router-dom';

import { Layout } from '@components/layout/Layout.tsx';
import { DefaultPage } from '@pages/default/DefaultPage.tsx';
import { Agent } from '@pages/menu/Agent.tsx';
import { Chat } from '@pages/menu/Chat.tsx';

import { PATH } from '@shared/constants/path.ts';

export const ROUTER = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: PATH.root,
        element: <DefaultPage />,
      },
      {
        path: PATH.agent,
        element: <Agent />,
      },
      {
        path: PATH.chat,
        element: <Chat />,
      },
    ],
  },
]);

