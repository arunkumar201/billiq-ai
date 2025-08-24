import { JobsOptions } from 'bullmq';
import { JOB_PRIORITIES, JOB_TYPES } from './job-types';
import { QUEUE_NAMES } from './queue-names';

/**
 * Queue-specific configurations
 */
export const QUEUE_CONFIGS = {
  [QUEUE_NAMES.EMAIL]: {
    name: QUEUE_NAMES.EMAIL,
    displayName: 'Email Service',
    description:
      'Handles all email sending operations including transactional, marketing, and notification emails',
    defaultJobOptions: {
      attempts: 3,
      backoff: {
        type: 'exponential' as const,
        delay: 2000,
      },
      // removeOnComplete: 100,
      // removeOnFail: 50,
      delay: 0,
    } as JobsOptions,
    concurrency: 5,
    limiter: {
      max: 100,
      duration: 60000,
    },
    jobTypeConfigs: {
      [JOB_TYPES.EMAIL.SEND_TRANSACTIONAL]: {
        priority: JOB_PRIORITIES.HIGH,
        attempts: 5,
        delay: 0,
      },
      [JOB_TYPES.EMAIL.SEND_MARKETING]: {
        priority: JOB_PRIORITIES.LOW,
        attempts: 2,
        delay: 5000,
      },
      [JOB_TYPES.EMAIL.SEND_NOTIFICATION]: {
        priority: JOB_PRIORITIES.NORMAL,
        attempts: 3,
        delay: 1000,
      },
      [JOB_TYPES.EMAIL.SEND_WELCOME]: {
        priority: JOB_PRIORITIES.HIGH,
        attempts: 3,
        delay: 0,
      },
      [JOB_TYPES.EMAIL.SEND_PASSWORD_RESET]: {
        priority: JOB_PRIORITIES.CRITICAL,
        attempts: 5,
        delay: 0,
      },
      [JOB_TYPES.EMAIL.SEND_VERIFICATION]: {
        priority: JOB_PRIORITIES.HIGH,
        attempts: 4,
        delay: 0,
      },
      [JOB_TYPES.EMAIL.SEND_INVOICE]: {
        priority: JOB_PRIORITIES.HIGH,
        attempts: 3,
        delay: 2000,
      },
      [JOB_TYPES.EMAIL.SEND_RECEIPT]: {
        priority: JOB_PRIORITIES.NORMAL,
        attempts: 3,
        delay: 1000,
      },
    },
  },
} as const;

/**
 * Get queue configuration by name
 */
export const getQueueConfig = (queueName: string) => {
  return QUEUE_CONFIGS[queueName as keyof typeof QUEUE_CONFIGS];
};

/**
 * Get job-specific configuration
 */
export const getJobConfig = (queueName: string, jobType: string) => {
  const queueConfig = getQueueConfig(queueName);
  if (!queueConfig) return null;

  return queueConfig.jobTypeConfigs[
    jobType as keyof typeof queueConfig.jobTypeConfigs
  ];
};
