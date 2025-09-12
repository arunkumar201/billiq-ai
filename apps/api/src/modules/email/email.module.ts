import { Module, forwardRef } from '@nestjs/common';
import { AwsModule } from '../aws/aws.module';
import { BullmqModule } from '../bullmq/bullmq.module';
import { EmailController } from './email.controller';
import { EmailService } from './email.service';
import { EmailTemplateService } from './email-template.service';
import { TemplateRenderer } from './template-renderer';

@Module({
  imports: [AwsModule, forwardRef(() => BullmqModule)],
  controllers: [EmailController],
  providers: [EmailService, EmailTemplateService, TemplateRenderer],
  exports: [EmailService, EmailTemplateService],
})
export class EmailModule {}
