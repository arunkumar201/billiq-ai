import * as fs from 'fs';
import * as path from 'path';

export interface TemplateData {
  [key: string]: string | number | boolean | string[];
}

export interface EmailTemplateConfig {
  headerIcon: string;
  headerTitle: string;
  mainMessage: string;
  actionUrl?: string;
  actionText?: string;
  showLinkBox?: boolean;
  additionalInfo?: string;
  features?: string[];
  featuresTitle?: string;
  footerMessage?: string;
}

export class TemplateRenderer {
  private readonly templatesPath: string;

  constructor() {
    this.templatesPath = path.join(__dirname, 'templates');
  }

  /**
   * Get available templates
   */
  getAvailableTemplates(): string[] {
    if (!fs.existsSync(this.templatesPath)) {
      return [];
    }
    return fs
      .readdirSync(this.templatesPath)
      .filter((file) => file.endsWith('.html'))
      .map((file) => file.replace('.html', ''));
  }

  async renderTemplate(
    templateType: string,
    data: TemplateData,
  ): Promise<{
    html: string;
    text: string;
  }> {
    const templatePath = path.join(this.templatesPath, `${templateType}.html`);

    if (!fs.existsSync(templatePath)) {
      throw new Error(`Template not found: ${templateType}`);
    }

    let html = fs.readFileSync(templatePath, 'utf-8');

    // Replace variables with actual data
    for (const [key, value] of Object.entries(data)) {
      if (this.isSimpleValue(value)) {
        const regex = new RegExp(`{{${key}}}`, 'g');
        html = html.replace(regex, String(value));
      }
    }

    const text = this.htmlToText(html);
    return { html, text };
  }

  private isSimpleValue(value: any): value is string | number | boolean {
    return typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean';
  }

  private htmlToText(html: string): string {
    return html
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, ' ')
      .trim();
  }
}
