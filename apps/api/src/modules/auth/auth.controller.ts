import { env } from '@/config/load-env';
import { Controller, Get, HttpException, HttpStatus, Logger, Res } from '@nestjs/common';
import type { Response } from 'express';

@Controller('auth')
export class AuthController {
  private readonly logger = new Logger(AuthController.name);

  @Get('docs')
  async renderAuthDocs(@Res() res: Response): Promise<void> {
    const authDocsUrl = `${env.WEB_URL}/api/auth/reference`;

    try {
      this.logger.log(`Fetching auth docs from: ${authDocsUrl}`);

      if (!authDocsUrl.startsWith('http')) {
        throw new HttpException(
          'Invalid WEB_URL configuration. Must include protocol (http/https).',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      res.redirect(authDocsUrl);
    } catch (error: unknown) {
      this.logger.error('Error fetching auth docs:', error);
      throw new HttpException('Error fetching auth docs', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
