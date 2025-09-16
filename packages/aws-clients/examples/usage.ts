import { initializeAWSClients } from "../src";

// Example usage of the AWS clients package

async function exampleS3Usage() {
  // Initialize clients for dev environment
  const { s3, config } = initializeAWSClients("dev");

  // Upload a file
  const uploadResult = await s3.upload({
    key: "documents/invoice-2024.pdf",
    body: Buffer.from("PDF content here"),
    contentType: "application/pdf",
    metadata: {
      userId: "user123",
      documentType: "invoice",
    },
  });
  console.log("Upload successful:", uploadResult);

  // Get a presigned URL for direct upload from browser
  const presignedUrl = await s3.getSignedUrl({
    key: "uploads/user123/profile-photo.jpg",
    operation: "putObject",
    expiresIn: 3600, // 1 hour
  });
  console.log("Presigned upload URL:", presignedUrl);

  // Download a file
  const downloadResult = await s3.download({
    key: "documents/invoice-2024.pdf",
  });
  console.log("Downloaded file metadata:", {
    contentType: downloadResult.contentType,
    size: downloadResult.contentLength,
    lastModified: downloadResult.lastModified,
  });

  // List files with prefix
  const listResult = await s3.list({
    prefix: "documents/",
    maxKeys: 10,
  });
  console.log("Files found:", listResult.objects);

  // Create a bucket with environment-specific naming
  const bucketName = config.naming.getS3BucketName("reports");
  await s3.createBucket(bucketName);
  console.log("Bucket created:", bucketName);
}

async function exampleSESUsage() {
  // Initialize clients for prod environment
  const { ses, config } = initializeAWSClients("prod");

  // Send a simple email
  const emailResult = await ses.sendEmail({
    to: "customer@example.com",
    subject: "Welcome to BillIQ AI",
    html: `
      <h1>Welcome!</h1>
      <p>Thank you for signing up for BillIQ AI.</p>
      <p>Get started by uploading your first invoice.</p>
    `,
    text: "Welcome! Thank you for signing up for BillIQ AI.",
    tags: [
      { name: "campaign", value: "welcome" },
      { name: "userId", value: "user123" },
    ],
  });
  console.log("Email sent:", emailResult.messageId);

  // Create an email template
  await ses.createTemplate({
    name: "invoice-notification",
    subject: "New Invoice from {{companyName}}",
    html: `
      <h2>You have a new invoice</h2>
      <p>Amount: ${{ amount }}</p>
      <p>Due Date: {{dueDate}}</p>
      <a href="{{invoiceUrl}}">View Invoice</a>
    `,
    text: "You have a new invoice. Amount: ${{amount}}, Due Date: {{dueDate}}",
  });

  // Send templated email
  const templatedResult = await ses.sendTemplatedEmail({
    to: "customer@example.com",
    template: "invoice-notification",
    templateData: {
      companyName: "ACME Corp",
      amount: "1,234.56",
      dueDate: "2024-12-31",
      invoiceUrl: "https://billiq-ai.com/invoice/123",
    },
  });
  console.log("Templated email sent:", templatedResult.messageId);

  // Send bulk emails
  const bulkResult = await ses.sendBulkTemplatedEmail({
    template: "invoice-notification",
    recipients: [
      {
        email: "customer1@example.com",
        templateData: {
          companyName: "ACME Corp",
          amount: "1,234.56",
          dueDate: "2024-12-31",
          invoiceUrl: "https://billiq-ai.com/invoice/123",
        },
      },
      {
        email: "customer2@example.com",
        templateData: {
          companyName: "XYZ Inc",
          amount: "567.89",
          dueDate: "2024-12-15",
          invoiceUrl: "https://billiq-ai.com/invoice/124",
        },
      },
    ],
  });
  console.log("Bulk email results:", {
    successful: bulkResult.successful.length,
    failed: bulkResult.failed.length,
  });

  // Verify email identity
  await ses.verifyEmailIdentity("noreply@billiq-ai.com");
  console.log("Email identity verification initiated");

  // Verify domain
  const domainVerification = await ses.verifyDomainIdentity("billiq-ai.com");
  console.log("Domain verification token:", domainVerification.verificationToken);
  console.log("Add this TXT record to your DNS: _amazonses.billiq-ai.com");

  // Check verification status
  const identities = await ses.listIdentities("Domain");
  const statusMap = await ses.getVerificationStatus(identities);
  statusMap.forEach((status, identity) => {
    console.log(`${identity}: ${status}`);
  });

  // Create configuration set
  const configSetName = config.naming.getSESConfigSetName("transactional");
  await ses.createConfigurationSet(configSetName);
  console.log("Configuration set created:", configSetName);
}

// Environment-specific configuration examples
async function demonstrateEnvironmentConfig() {
  // Development environment
  const devClients = initializeAWSClients("dev");
  console.log("Dev S3 bucket:", devClients.config.naming.getS3BucketName("uploads"));
  // Output: billiq-ai-dev-uploads

  // Production environment
  const prodClients = initializeAWSClients("prod");
  console.log("Prod S3 bucket:", prodClients.config.naming.getS3BucketName("uploads"));
  // Output: billiq-ai-prod-uploads

  // Staging environment
  const stagingClients = initializeAWSClients("staging");
  console.log("Staging SES config:", stagingClients.config.naming.getSESConfigSetName("marketing"));
  // Output: billiq-ai-staging-marketing
}

// Error handling examples
async function demonstrateErrorHandling() {
  const { s3, ses } = initializeAWSClients("dev");

  try {
    await s3.download({
      key: "non-existent-file.pdf",
    });
  } catch (error) {
    console.error("S3 download error:", error);
  }

  try {
    await ses.sendEmail({
      to: "invalid-email",
      subject: "Test",
      text: "Test email",
    });
  } catch (error) {
    console.error("SES send error:", error);
  }
}

// Run examples (uncomment to test)
// exampleS3Usage().catch(console.error);
// exampleSESUsage().catch(console.error);
// demonstrateEnvironmentConfig().catch(console.error);
// demonstrateErrorHandling().catch(console.error);
