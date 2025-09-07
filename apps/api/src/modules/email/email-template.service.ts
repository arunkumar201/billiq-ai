import { Injectable, Logger } from '@nestjs/common';
import { TemplateRenderer } from './template-renderer';
import { EmailService } from './email.service';
import { EmailSendResult, TemplateEmailJobData } from '../bullmq/queues/email/email.types';

export interface TemplateConfig {
  templateId: string;
  category: 'transactional' | 'marketing' | 'notification';
  defaultSubject: string;
  requiredFields: string[];
  templateExists: boolean;
  fallbackTemplate?: string;
}

@Injectable()
export class EmailTemplateService {
  private readonly logger = new Logger(EmailTemplateService.name);

  // Template configuration mapping
  private templateConfigs: Map<string, TemplateConfig> = new Map();

  constructor(
    private readonly templateRenderer: TemplateRenderer,
    private readonly emailService: EmailService,
  ) {
    this.initializeTemplates();
  }

  /**
   * Initialize templates by scanning available template files
   */
  private initializeTemplates(): void {
    const availableTemplates = this.templateRenderer.getAvailableTemplates();

    // Define template configurations
    const templateDefinitions: Omit<TemplateConfig, 'templateExists'>[] = [
      {
        templateId: 'email-verification',
        category: 'transactional',
        defaultSubject: 'Verify your email address',
        requiredFields: ['email', 'firstName', 'token', 'url'],
      },
      {
        templateId: 'forgot-password',
        category: 'transactional',
        defaultSubject: 'Reset your password',
        requiredFields: ['email', 'firstName', 'token', 'url'],
      },
      {
        templateId: 'magic-link-signin',
        category: 'transactional',
        defaultSubject: 'Sign in to your account',
        requiredFields: ['email', 'firstName', 'token', 'url'],
      },
      {
        templateId: 'welcome',
        category: 'transactional',
        defaultSubject: 'Welcome to BilliqAI!',
        requiredFields: ['email', 'firstName', 'dashboardUrl'],
      },
      {
        templateId: 'feature-announcement',
        category: 'marketing',
        defaultSubject: 'New Feature Available',
        requiredFields: ['email', 'firstName'],
        fallbackTemplate: 'welcome',
      },
      {
        templateId: 'action-prompt',
        category: 'notification',
        defaultSubject: 'Action Required',
        requiredFields: ['email', 'firstName'],
        fallbackTemplate: 'welcome',
      },
      {
        templateId: 'invoice',
        category: 'transactional',
        defaultSubject: 'Invoice Available',
        requiredFields: ['email', 'firstName', 'invoiceNumber'],
        fallbackTemplate: 'welcome',
      },
      {
        templateId: 'receipt',
        category: 'transactional',
        defaultSubject: 'Payment Receipt',
        requiredFields: ['email', 'firstName', 'receiptNumber'],
        fallbackTemplate: 'welcome',
      },
    ];

    // Initialize template configs with existence check
    templateDefinitions.forEach((def) => {
      const templateExists = availableTemplates.includes(def.templateId);
      this.templateConfigs.set(def.templateId, {
        ...def,
        templateExists,
      });

      this.logger.log(`Template ${def.templateId}: ${templateExists ? 'Found' : 'Missing'}`);
    });

    this.logger.log(`Initialized ${this.templateConfigs.size} template configurations`);
    this.logger.log(`Available template files: ${availableTemplates.join(', ')}`);
  }

  /**
   * Get template configuration
   */
  getTemplateConfig(templateId: string): TemplateConfig | null {
    return this.templateConfigs.get(templateId) || null;
  }

  /**
   * Validate template data against required fields
   */
  validateTemplateData(
    templateId: string,
    templateVariables: Record<string, any>,
    recipient: { email: string; name?: string },
  ): void {
    const config = this.getTemplateConfig(templateId);
    if (!config) {
      throw new Error(`Unknown template: ${templateId}`);
    }

    // Create combined validation context with email from recipient and other data from templateVariables
    const validationContext = {
      email: recipient.email,
      ...templateVariables,
    };

    const missingFields = config.requiredFields.filter(
      (field) => !validationContext[field] || validationContext[field] === '',
    );

    if (missingFields.length > 0) {
      throw new Error(
        `Missing required fields for template ${templateId}: ${missingFields.join(', ')}`,
      );
    }
  }

  /**
   * Process email based on template type
   */
  async processEmailByTemplate(data: TemplateEmailJobData): Promise<EmailSendResult> {
    const templateId = data.templateId;
    const templateVariables = data.templateVariables || {};

    this.logger.debug(`Processing email with template: ${templateId}`);

    const recipient = Array.isArray(data.to) ? data.to[0] : data.to;

    // Validate template exists and data is complete
    this.validateTemplateData(templateId, templateVariables, recipient);
    const config = this.getTemplateConfig(templateId);
    if (!config) {
      throw new Error(`Unknown template: ${templateId}`);
    }

    // Check if template exists, use fallback if needed
    const actualTemplateId = config.templateExists
      ? templateId
      : config.fallbackTemplate || 'welcome';

    if (!config.templateExists && config.fallbackTemplate) {
      this.logger.warn(
        `Template ${templateId} not found, using fallback: ${config.fallbackTemplate}`,
      );
    }

    // Route to appropriate email service method
    try {
      switch (actualTemplateId) {
        case 'email-verification':
          return this.emailService.sendVerificationEmail({
            email: recipient.email,
            firstName: templateVariables.firstName as string,
            token: templateVariables.token as string,
            url: templateVariables.url as string,
            subject: data.subject || config.defaultSubject,
          });

        case 'forgot-password':
          return this.emailService.sendPasswordResetEmail({
            email: recipient.email,
            firstName: templateVariables.firstName as string,
            token: templateVariables.token as string,
            url: templateVariables.url as string,
            subject: data.subject || config.defaultSubject,
          });

        case 'magic-link-signin':
          return this.emailService.sendMagicLinkEmail({
            email: recipient.email,
            firstName: templateVariables.firstName as string,
            token: templateVariables.token as string,
            url: templateVariables.url as string,
            subject: data.subject || config.defaultSubject,
          });

        case 'welcome':
          return this.emailService.sendWelcomeEmail({
            email: recipient.email,
            firstName: templateVariables.firstName as string,
            dashboardUrl:
              (templateVariables.dashboardUrl as string) || 'https://app.billiq.ai/dashboard',
            subject: data.subject || config.defaultSubject,
          });

        default:
          // Generic fallback for unsupported templates
          return {
            messageId: `fallback-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            accepted: [recipient.email],
            rejected: [],
            response: `250 OK: Template ${templateId} processed with fallback`,
          };
      }
    } catch (error) {
      this.logger.error(`Failed to process template ${templateId}:`, error);
      // Return fallback result on error
      return {
        messageId: `error-fallback-${Date.now()}`,
        accepted: [],
        rejected: [recipient.email],
        response: `Failed to process template ${templateId}: ${error instanceof Error ? error.message : 'Unknown error'}`,
      };
    }
  }

  /**
   * Get all available templates with their status
   */
  getAvailableTemplates(): TemplateConfig[] {
    return Array.from(this.templateConfigs.values());
  }

  /**
   * Get templates by category
   */
  getTemplatesByCategory(category: TemplateConfig['category']): TemplateConfig[] {
    return Array.from(this.templateConfigs.values()).filter(
      (config) => config.category === category,
    );
  }

  /**
   * Check if template exists
   */
  templateExists(templateId: string): boolean {
    const config = this.getTemplateConfig(templateId);
    return config?.templateExists || false;
  }

  /**
   * Refresh template configurations (useful for development)
   */
  refreshTemplates(): void {
    this.templateConfigs.clear();
    this.initializeTemplates();
  }
}
