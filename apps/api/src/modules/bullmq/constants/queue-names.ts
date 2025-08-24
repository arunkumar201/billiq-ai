/**
 *  queue names
 */
export const QUEUE_NAMES = {
  EMAIL: 'billiq-email',
  // SMS: 'billiq-sms',
  // NOTIFICATION: 'billiq-notification',
  // WEBHOOK: 'billiq-webhook',
} as const;

export type QueueName = (typeof QUEUE_NAMES)[keyof typeof QUEUE_NAMES];

/**
 * Get all queue names as array
 */
export const getAllQueueNames = (): QueueName[] => {
  return Object.values(QUEUE_NAMES);
};
