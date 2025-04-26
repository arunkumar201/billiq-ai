import type { ThemeProviderProps } from 'next-themes';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './providers/theme';

type DesignSystemProviderProperties = ThemeProviderProps;

export const DesignSystemProvider = ({
  children,
  ...properties
}: DesignSystemProviderProperties) => (
  <ThemeProvider {...properties}>
    {children}
    <Toaster />
  </ThemeProvider>
);
