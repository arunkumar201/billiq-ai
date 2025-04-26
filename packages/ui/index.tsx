import { Toaster } from 'react-hot-toast';
import type { ThemeProviderWithProps } from './providers/theme-provider';
import { ThemeProvider } from './providers/theme-provider';

export const DesignSystemProvider = ({ children, ...properties }: ThemeProviderWithProps) => (
  <ThemeProvider {...properties}>
    {children}
    <Toaster />
  </ThemeProvider>
);

export { useTheme } from 'next-themes';
export * from './providers/theme-provider';
