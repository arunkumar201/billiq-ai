import { HttpService } from '@nestjs/axios';
import { Controller, Get, Logger, Res } from '@nestjs/common';
import type { Response } from 'express';
import { firstValueFrom } from 'rxjs';
import { env } from 'src/config/load-env';

@Controller('auth')
export class AuthController {
  private readonly logger = new Logger(AuthController.name);

  constructor(private readonly httpService: HttpService) {}

  @Get('docs')
  async renderAuthDocs(@Res() res: Response): Promise<void> {
    const authDocsUrl = `${env.WEB_URL}/api/auth/reference`;

    try {
      this.logger.log(`Fetching auth docs from: ${authDocsUrl}`);

      const response = await firstValueFrom(
        this.httpService.get(authDocsUrl, {
          timeout: 30000,
          headers: {
            'User-Agent': 'NestJS-Server/1.0',
            Accept:
              'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          },
        }),
      );

      let htmlContent = response.data as string;

      // Fix base URLs to point to the original server
      const baseUrlPattern = /<base href="[^"]*">/g;
      if (baseUrlPattern.test(htmlContent)) {
        htmlContent = htmlContent.replace(
          baseUrlPattern,
          `<base href="${authDocsUrl}/">`,
        );
      } else {
        // Add base tag if it doesn't exist
        htmlContent = htmlContent.replace(
          '<head>',
          `<head>\n  <base href="${authDocsUrl}/">`,
        );
      }

      // Fix relative asset URLs (CSS, JS, images)
      htmlContent = htmlContent
        .replace(/src="(?!http|\/\/|data:)([^"]*)"/g, `src="${authDocsUrl}/$1"`)
        .replace(
          /href="(?!http|\/\/|#|mailto:)([^"]*)"/g,
          `href="${authDocsUrl}/$1"`,
        )
        .replace(
          /url\('(?!http|\/\/|data:)([^']+)'\)/g,
          `url('${authDocsUrl}/$1')`,
        );

      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache');
      res.send(htmlContent);

      this.logger.log('Auth docs served successfully');
    } catch (error) {
      this.logger.error('Error fetching auth docs:', error);

      res.status(500);
      res.setHeader('Content-Type', 'text/plain');
      res.send(
        `Error loading documentation: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }
}
