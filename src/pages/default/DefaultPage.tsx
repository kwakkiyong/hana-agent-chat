import { Navigate } from 'react-router-dom';

import { PATH } from '@shared/constants/path.ts';
import { JsxElement } from '@shared/types/commonTypes.ts';

export const DefaultPage = (): JsxElement => {
  return <Navigate to={PATH.agent} replace={true} />;
};
