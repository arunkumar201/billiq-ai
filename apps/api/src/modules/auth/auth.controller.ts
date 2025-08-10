import { Controller, Get, Header, Res } from '@nestjs/common';
import type { Response } from 'express';
import { HttpService } from '@nestjs/axios';
import { env } from 'src/config/load-env';

@Controller('auth')
export class AuthController {
  constructor(private readonly httpService: HttpService) {}

  @Get('docs')
  @Header('Content-Type', 'text/html')
  async renderAuthDocs(@Res() res: Response) {
    const authDocsUrl = `${env.WEB_URL}/api/auth/reference`;

    try {
      const response = await this.httpService.axiosRef.get(authDocsUrl);
      const htmlContent = response.data as string;

      const modifiedContent = htmlContent.replace(
        /<base href="[^"]*">/g,
        `<base href="${authDocsUrl}/">`,
      );

      return res.send(modifiedContent);
    } catch (error) {
      console.error('Error fetching auth docs:', error);
      return res.status(500).send('Error loading documentation');
    }
  }
}
