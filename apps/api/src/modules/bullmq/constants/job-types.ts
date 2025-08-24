/**
 * Job type constants for different queue operations
 */
export const JOB_TYPES = {
  EMAIL: {
    SEND_TRANSACTIONAL: 'send-transactional',
    SEND_MARKETING: 'send-marketing',
    SEND_NOTIFICATION: 'send-notification',
    SEND_WELCOME: 'send-welcome',
    SEND_PASSWORD_RESET: 'send-password-reset',
    SEND_VERIFICATION: 'send-verification',
    SEND_INVOICE: 'send-invoice',
    SEND_RECEIPT: 'send-receipt',
  },
  // Future job types for other queues
  // SMS: {
  //   SEND_OTP: 'send-otp',
  //   SEND_NOTIFICATION: 'send-notification',
  // },
} as const;

/**
 * Email job types for type safety
 */
export type EmailJobType =
  (typeof JOB_TYPES.EMAIL)[keyof typeof JOB_TYPES.EMAIL];

/**
 * Job priority levels
 */
export const JOB_PRIORITIES = {
  CRITICAL: 10,
  HIGH: 8,
  NORMAL: 5,
  LOW: 3,
  BULK: 1,
} as const;

export type JobPriority = (typeof JOB_PRIORITIES)[keyof typeof JOB_PRIORITIES];
