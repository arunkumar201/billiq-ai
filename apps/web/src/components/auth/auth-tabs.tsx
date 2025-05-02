'use client';

import { Tabs, TabsList, TabsTrigger } from '@billiq/ui/tabs';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export const authTabs = [
  {
    id: 'sign-in',
    label: 'Sign In',
    path: '/auth/sign-in',
  },
  {
    id: 'sign-up',
    label: 'Sign Up',
    path: '/auth/sign-up',
  },
];

export function AuthTabs() {
  const router = useRouter();
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState<string>('sign-in');

  useEffect(() => {
    // Set active tab based on current path
    if (pathname === '/auth/sign-in') {
      setActiveTab('sign-in');
    } else if (pathname === '/auth/sign-up') {
      setActiveTab('sign-up');
    }
  }, [pathname]);

  const handleTabChange = (value: string) => {
    setActiveTab(value);

    const selectedTab = authTabs.find((tab) => tab.id === value);
    if (selectedTab && pathname !== selectedTab.path) {
      router.push(selectedTab.path);
    }
  };

  return (
    <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full mb-6">
      <TabsList className="grid w-full grid-cols-2">
        {authTabs.map((tab) => (
          <TabsTrigger
            key={tab.id}
            value={tab.id}
            className="data-[state=active]:bg-blue-50 border-2
						[&[data-state=active]:border-blue-500] dark:data-[state=active]:bg-blue-950/40 dark:[&[data-state=active]:border-2]"
          >
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
