import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsObject, IsEmail } from 'class-validator';

export class SendEmailDto {
  @ApiProperty({
    description: 'Recipient email address',
    example: 'user@example.com',
  })
  @IsEmail()
  @IsNotEmpty()
  to: string;

  @ApiProperty({
    description: 'Email subject',
    example: 'Welcome to BilliqAI!',
  })
  @IsString()
  @IsNotEmpty()
  subject: string;

  @ApiProperty({
    description: 'Email template type',
    example: 'email-verification',
    enum: [
      'email-verification',
      'forgot-password',
      'magic-link-signin',
      'welcome',
      'feature-announcement',
      'action-prompt',
      'invoice',
      'receipt',
    ],
  })
  @IsString()
  @IsNotEmpty()
  templateType: string;

  @ApiProperty({
    description: 'Template data variables',
    example: {
      firstName: 'John',
      token: 'abc123',
      url: 'https://app.billiq.ai/verify?token=abc123',
    },
  })
  @IsObject()
  templateData: Record<string, any>;

  @ApiProperty({
    description: 'Sender email address (optional)',
    example: 'noreply@billiq.ai',
    required: false,
  })
  @IsString()
  @IsOptional()
  from?: string;

  @ApiProperty({
    description: 'Reply-to email address (optional)',
    example: 'support@billiq.ai',
    required: false,
  })
  @IsString()
  @IsOptional()
  replyTo?: string;
}

export class EmailResponseDto {
  @ApiProperty({
    description: 'Whether the email was queued successfully',
    example: true,
  })
  success: boolean;

  @ApiProperty({
    description: 'Response message',
    example: 'Email queued successfully',
  })
  message: string;

  @ApiProperty({
    description: 'Job ID for tracking (optional)',
    example: '12345',
    required: false,
  })
  jobId?: string;
}

export class VerificationEmailDto {
  @ApiProperty({
    description: 'User email address',
    example: 'user@example.com',
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    description: 'User first name',
    example: 'John',
  })
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @ApiProperty({
    description: 'Verification token',
    example: 'abc123token456',
  })
  @IsString()
  @IsNotEmpty()
  token: string;

  @ApiProperty({
    description: 'Verification URL',
    example: 'https://app.billiq.ai/verify?token=abc123token456',
  })
  @IsString()
  @IsNotEmpty()
  url: string;
}

export class PasswordResetEmailDto {
  @ApiProperty({
    description: 'User email address',
    example: 'user@example.com',
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    description: 'User first name',
    example: 'John',
  })
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @ApiProperty({
    description: 'Password reset token',
    example: 'reset123token456',
  })
  @IsString()
  @IsNotEmpty()
  token: string;

  @ApiProperty({
    description: 'Password reset URL',
    example: 'https://app.billiq.ai/reset-password?token=reset123token456',
  })
  @IsString()
  @IsNotEmpty()
  url: string;
}

export class MagicLinkEmailDto {
  @ApiProperty({
    description: 'User email address',
    example: 'user@example.com',
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    description: 'User first name',
    example: 'John',
  })
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @ApiProperty({
    description: 'Magic link token',
    example: 'magic123token456',
  })
  @IsString()
  @IsNotEmpty()
  token: string;

  @ApiProperty({
    description: 'Magic link URL',
    example: 'https://app.billiq.ai/auth/magic-link?token=magic123token456',
  })
  @IsString()
  @IsNotEmpty()
  url: string;
}

export class WelcomeEmailDto {
  @ApiProperty({
    description: 'User email address',
    example: 'user@example.com',
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    description: 'User first name',
    example: 'John',
  })
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @ApiProperty({
    description: 'Dashboard URL',
    example: 'https://app.billiq.ai/dashboard',
  })
  @IsString()
  @IsNotEmpty()
  dashboardUrl: string;
}
