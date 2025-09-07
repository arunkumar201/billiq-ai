# AWS Services Packages

This directory contains two main packages for AWS services integration:

## 📦 Packages

### 1. `@billiq-ai/aws-clients`
AWS SDK v3 client factories with typed helpers for S3 and SES services.

**Features:**
- 🏭 Singleton factory pattern for efficient client reuse
- 🔒 Environment-specific configurations (dev/prod/staging)
- 📝 Full TypeScript support with strict typing
- 🎯 Simplified APIs for common operations
- 🔄 Automatic retry and error handling
- 🏷️ Consistent resource naming conventions

### 2. `@billiq-ai/infra`
CDK infrastructure as code for provisioning AWS resources.

**Features:**
- 🏗️ Infrastructure defined as TypeScript code
- 🌍 Multi-environment support
- 🔐 Security best practices built-in
- 📊 Cost optimization through lifecycle policies
- 🏷️ Automatic tagging and exports

## 🚀 Quick Start

### Installation

From the root of your monorepo:

```bash
# Install dependencies for aws-clients
cd packages/aws-clients
npm install

# Install dependencies for infra
cd ../infra
npm install
```

### Building

```bash
# Build aws-clients
cd packages/aws-clients
npm run build

# Build infra
cd ../infra
npm run build
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in your project root:

```env
# AWS Configuration
AWS_REGION=ap-south-1
AWS_ACCOUNT_ID=123456789012
APP_NAME=billiq-ai

# Optional: Explicit credentials (uses default chain if not provided)
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key

# SES Configuration
DEFAULT_FROM_EMAIL=noreply@billiq-ai.com
NOTIFICATION_EMAIL=admin@billiq-ai.com

# S3 Configuration
AWS_KMS_KEY_ID=your-kms-key-id  # Optional, for production encryption
```

## 📖 Usage Examples

### Using AWS Clients in Your App

```typescript
import { initializeAWSClients } from '@billiq-ai/aws-clients';

// Initialize for your environment
const { s3, ses, config } = initializeAWSClients('dev');

// Upload a file to S3
await s3.upload({
  key: 'invoices/2024/invoice-001.pdf',
  body: fileBuffer,
  contentType: 'application/pdf',
});

// Send an email via SES
await ses.sendEmail({
  to: 'customer@example.com',
  subject: 'Your Invoice is Ready',
  html: '<h1>Invoice Available</h1>',
});
```

### Deploying Infrastructure

```bash
# Navigate to infra package
cd packages/infra

# Bootstrap CDK (first time only)
npm run bootstrap

# Deploy to development
npm run deploy:dev

# Deploy to production
npm run deploy:prod

# View changes before deploying
npm run diff -- --context env=dev

# Destroy stacks (careful!)
npm run destroy -- --context env=dev
```

## 🏗️ Architecture

### Resource Naming Convention

All resources follow a consistent naming pattern:

```
{app-name}-{environment}-{resource-type}
```

Examples:
- S3: `billiq-ai-dev-uploads`, `billiq-ai-prod-assets`
- SES: `billiq-ai-dev-default`, `billiq-ai-prod-transactional`

### S3 Bucket Structure

Three types of buckets are created per environment:

1. **Uploads Bucket**: User-uploaded files
   - Versioning enabled in production
   - Lifecycle rules for cost optimization
   - CORS configured for web uploads

2. **Assets Bucket**: Static files (images, CSS, JS)
   - Public read access
   - CloudFront compatible
   - Automatic cleanup policies

3. **Backups Bucket**: Database and system backups
   - Always retained
   - Automatic transition to Glacier
   - Maximum security settings

### SES Configuration

- **Configuration Sets**: Track email events
- **SNS Topics**: Bounce and complaint notifications
- **Domain Verification**: Automatic DKIM setup
- **Templates**: Reusable email templates
- **Sandbox Mode**: Automatic for non-production

## 🔐 Security Features

### S3 Security
- ✅ Encryption at rest (KMS for production)
- ✅ HTTPS-only access enforced
- ✅ Public access blocked by default
- ✅ Versioning for production buckets
- ✅ MFA delete protection available

### SES Security
- ✅ TLS required for all connections
- ✅ Configuration sets for tracking
- ✅ Bounce/complaint handling
- ✅ Domain verification with DKIM
- ✅ Rate limiting built-in

## 📊 Cost Optimization

### S3 Lifecycle Policies
- Incomplete multipart uploads cleaned after 7 days
- Old versions transitioned to cheaper storage
- Automatic deletion of old non-production data
- Glacier archival for backups

### SES Best Practices
- Bulk sending for efficiency
- Template caching
- Configuration set reuse
- Proper bounce handling to maintain reputation

## 🧪 Testing

### Local Testing

```typescript
// Test S3 operations
const { s3 } = initializeAWSClients('dev');
const url = await s3.getSignedUrl({
  key: 'test-file.pdf',
  operation: 'putObject',
});
console.log('Upload to:', url);

// Test SES operations
const { ses } = initializeAWSClients('dev');
await ses.verifyEmailIdentity('test@example.com');
```

### CDK Testing

```bash
# Synthesize CloudFormation templates
cd packages/infra
npm run synth

# Check generated templates
ls -la cdk.out/
```

## 🔄 Migration Guide

### From SDK v2 to v3

Our package uses AWS SDK v3, which offers:
- Modular architecture (smaller bundle sizes)
- First-class TypeScript support
- Improved performance
- Better tree-shaking

Migration is handled internally, but if you're migrating existing code:

```typescript
// Old (SDK v2)
const AWS = require('aws-sdk');
const s3 = new AWS.S3();

// New (Our package)
import { initializeAWSClients } from '@billiq-ai/aws-clients';
const { s3 } = initializeAWSClients('dev');
```

## 📚 API Reference

### S3 Client Methods

- `upload(options)`: Upload files to S3
- `download(options)`: Download files from S3
- `delete(bucket, key)`: Delete objects
- `list(options)`: List objects with prefix
- `getSignedUrl(options)`: Generate presigned URLs
- `createBucket(name)`: Create and configure buckets

### SES Client Methods

- `sendEmail(options)`: Send simple emails
- `sendTemplatedEmail(options)`: Send with templates
- `sendBulkTemplatedEmail(options)`: Bulk sending
- `createTemplate(template)`: Create email templates
- `verifyEmailIdentity(email)`: Verify email addresses
- `verifyDomainIdentity(domain)`: Verify domains
- `createConfigurationSet(name)`: Create config sets

## 🐛 Troubleshooting

### Common Issues

1. **Access Denied Errors**
   - Check IAM permissions
   - Verify bucket policies
   - Ensure credentials are configured

2. **SES Sandbox Mode**
   - Verify email addresses in development
   - Request production access for production

3. **CDK Deployment Failures**
   - Run `npm run bootstrap` first
   - Check AWS credentials
   - Verify account limits

## 📮 Support

For issues or questions:
1. Check the examples in `/examples` directory
2. Review the TypeScript types for API details
3. Check AWS service limits and quotas

## 📄 License

Proprietary - BillIQ AI
