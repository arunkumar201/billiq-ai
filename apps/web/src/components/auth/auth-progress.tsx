'use client';

import { cn } from '@billiq/ui/lib/utils';
import { usePathname } from 'next/navigation';

interface Step {
  id: string;
  label: string;
  path: string;
}

const steps: Step[] = [
  { id: 'sign-in', label: 'Sign In', path: '/auth/sign-in' },
  { id: 'sign-up', label: 'Create Account', path: '/auth/sign-up' },
  { id: 'verification', label: 'Verify Email', path: '/auth/verification' },
  { id: 'workspace', label: 'Setup Workspace', path: '/auth/workspace' },
];

export function AuthProgress() {
  const pathname = usePathname();

  // Find current step index
  const currentStepIndex = steps.findIndex((step) => pathname?.includes(step.id));

  return (
    <div className="mb-8">
      <div className="flex justify-between">
        {steps.map((step, index) => {
          // Determine if step is active, completed, or upcoming
          const isActive = index === currentStepIndex;
          const isCompleted = index < currentStepIndex;
          const isUpcoming = index > currentStepIndex;

          return (
            <div key={step.id} className="flex flex-col items-center">
              {/* Step indicator */}
              <div
                className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium',
                  isActive && 'bg-blue-600 text-white ring-4 ring-blue-100 dark:ring-blue-900/30',
                  isCompleted && 'bg-green-600 text-white',
                  isUpcoming && 'bg-gray-200 text-gray-400 dark:bg-gray-800',
                )}
              >
                {isCompleted ? (
                  <svg
                    className="h-4 w-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <title>Completed step</title>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
                  index + 1
                )}
              </div>

              {/* Step label */}
              <span
                className={cn(
                  'mt-2 text-xs font-medium',
                  isActive && 'text-blue-600 dark:text-blue-400',
                  isCompleted && 'text-green-600 dark:text-green-400',
                  isUpcoming && 'text-gray-400 dark:text-gray-500',
                )}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Progress bar connecting steps */}
      <div className="relative mt-4">
        <div className="absolute inset-0 flex items-center">
          <div className="h-0.5 w-full bg-gray-200 dark:bg-gray-800" />
        </div>
        <div
          className="absolute inset-0 flex items-center"
          style={{
            width: `${Math.max(0, (currentStepIndex / (steps.length - 1)) * 100)}%`,
          }}
        >
          <div className="h-0.5 w-full bg-blue-600 dark:bg-blue-500" />
        </div>
      </div>
    </div>
  );
}
