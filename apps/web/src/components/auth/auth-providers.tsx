'use client';

import { Button } from '@billiq/ui/components/index';
import { FaGithub } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';

interface AuthProvidersProps {
  onProviderClick: (providerId: string) => void;
}

const providers = [
  {
    id: 'google',
    name: 'Google',
    icon: FcGoogle,
    className:
      'bg-white hover:bg-gray-50 text-gray-800 border border-gray-300 hover:shadow-md dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-white dark:border-gray-700',
  },
  {
    id: 'github',
    name: 'GitHub',
    icon: FaGithub,
    className: 'bg-[#24292e] hover:bg-[#2c3136] text-white hover:shadow-md',
  },
];

export function AuthProviders({ onProviderClick }: AuthProvidersProps) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        {providers.map((provider) => {
          const Icon = provider.icon;
          return (
            <Button
              key={provider.id}
              type="button"
              variant="outline"
              className={`h-10 space-x-2  rounded-lg ${provider.className} transition-all duration-200 backdrop-blur-sm border-2 border-gray-200 dark:border-gray-800`}
              onClick={() => onProviderClick(provider.id)}
            >
              <Icon className="h-5 w-5" />
              <span className="text-sm font-medium">{provider.name}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
