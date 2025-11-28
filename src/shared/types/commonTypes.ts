import { JSX, ReactNode } from 'react';

export interface ChildrenProps {
  children: ReactNode;
}

export type JsxElement = JSX.Element;

export interface ErrorFallbackProps {
  error: Error;
  resetErrorBoundary: () => void;
}

