"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.S3Stack = void 0;
const aws_cdk_lib_1 = require("aws-cdk-lib");
const iam = __importStar(require("aws-cdk-lib/aws-iam"));
const s3 = __importStar(require("aws-cdk-lib/aws-s3"));
class S3Stack extends aws_cdk_lib_1.Stack {
    // biome-ignore lint/nursery/useConsistentMemberAccessibility: <explanation>
    uploadsBucket;
    // biome-ignore lint/nursery/useConsistentMemberAccessibility: <explanation>
    assetsBucket;
    // biome-ignore lint/nursery/useConsistentMemberAccessibility: <explanation>
    backupsBucket;
    constructor(scope, id, props) {
        super(scope, id, props);
        const { environment, appName } = props;
        const isProd = environment === "prod";
        // Uploads bucket for user-uploaded files
        this.uploadsBucket = new s3.Bucket(this, "UploadsBucket", {
            bucketName: `${appName}-${environment}-uploads`.toLowerCase(),
            versioned: isProd,
            encryption: isProd
                ? s3.BucketEncryption.KMS_MANAGED
                : s3.BucketEncryption.S3_MANAGED,
            blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
            removalPolicy: isProd ? aws_cdk_lib_1.RemovalPolicy.RETAIN : aws_cdk_lib_1.RemovalPolicy.DESTROY,
            autoDeleteObjects: !isProd,
            lifecycleRules: [
                {
                    id: "delete-incomplete-uploads",
                    abortIncompleteMultipartUploadAfter: aws_cdk_lib_1.Duration.days(7),
                },
                {
                    id: "transition-old-versions",
                    noncurrentVersionTransitions: isProd
                        ? [
                            {
                                storageClass: s3.StorageClass.INFREQUENT_ACCESS,
                                transitionAfter: aws_cdk_lib_1.Duration.days(30),
                            },
                            {
                                storageClass: s3.StorageClass.GLACIER,
                                transitionAfter: aws_cdk_lib_1.Duration.days(90),
                            },
                        ]
                        : [],
                    noncurrentVersionExpiration: aws_cdk_lib_1.Duration.days(isProd ? 365 : 30),
                },
            ],
            cors: [
                {
                    allowedMethods: [
                        s3.HttpMethods.GET,
                        s3.HttpMethods.PUT,
                        s3.HttpMethods.POST,
                        s3.HttpMethods.DELETE,
                        s3.HttpMethods.HEAD,
                    ],
                    allowedOrigins: isProd
                        ? ["https://billiq-ai.com", "https://www.billiq-ai.com"]
                        : ["http://localhost:3000", "http://localhost:3001"],
                    allowedHeaders: ["*"],
                    exposedHeaders: ["ETag", "x-amz-server-side-encryption"],
                    maxAge: 3000,
                },
            ],
        });
        this.assetsBucket = new s3.Bucket(this, "AssetsBucket", {
            bucketName: `${appName}-${environment}-assets`.toLowerCase(),
            versioned: false,
            encryption: s3.BucketEncryption.S3_MANAGED,
            blockPublicAccess: new s3.BlockPublicAccess({
                blockPublicAcls: false,
                blockPublicPolicy: false,
                ignorePublicAcls: false,
                restrictPublicBuckets: false,
            }),
            removalPolicy: isProd ? aws_cdk_lib_1.RemovalPolicy.RETAIN : aws_cdk_lib_1.RemovalPolicy.DESTROY,
            autoDeleteObjects: !isProd,
            publicReadAccess: true,
            websiteIndexDocument: "index.html",
            websiteErrorDocument: "error.html",
            lifecycleRules: [
                {
                    id: "delete-old-assets",
                    expiration: aws_cdk_lib_1.Duration.days(isProd ? 90 : 7),
                },
            ],
        });
        this.backupsBucket = new s3.Bucket(this, "BackupsBucket", {
            bucketName: `${appName}-${environment}-backups`.toLowerCase(),
            versioned: true,
            encryption: s3.BucketEncryption.KMS_MANAGED,
            blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
            removalPolicy: aws_cdk_lib_1.RemovalPolicy.RETAIN,
            lifecycleRules: [
                {
                    id: "transition-to-glacier",
                    transitions: [
                        {
                            storageClass: s3.StorageClass.GLACIER,
                            transitionAfter: aws_cdk_lib_1.Duration.days(30),
                        },
                        {
                            storageClass: s3.StorageClass.DEEP_ARCHIVE,
                            transitionAfter: aws_cdk_lib_1.Duration.days(180),
                        },
                    ],
                },
            ],
        });
        this.addBucketPolicies();
        this.exportValues();
    }
    addBucketPolicies() {
        this.uploadsBucket.addToResourcePolicy(new iam.PolicyStatement({
            sid: "DenyInsecureConnections",
            effect: iam.Effect.DENY,
            principals: [new iam.AnyPrincipal()],
            actions: ["s3:*"],
            resources: [
                this.uploadsBucket.bucketArn,
                `${this.uploadsBucket.bucketArn}/*`,
            ],
            conditions: {
                Bool: {
                    "aws:SecureTransport": "false",
                },
            },
        }));
        this.backupsBucket.addToResourcePolicy(new iam.PolicyStatement({
            sid: "DenyInsecureConnections",
            effect: iam.Effect.DENY,
            principals: [new iam.AnyPrincipal()],
            actions: ["s3:*"],
            resources: [
                this.backupsBucket.bucketArn,
                `${this.backupsBucket.bucketArn}/*`,
            ],
            conditions: {
                Bool: {
                    "aws:SecureTransport": "false",
                },
            },
        }));
    }
    exportValues() {
        this.exportValue(this.uploadsBucket.bucketName, {
            name: `${this.stackName}-UploadsBucketName`,
        });
        this.exportValue(this.assetsBucket.bucketName, {
            name: `${this.stackName}-AssetsBucketName`,
        });
        this.exportValue(this.backupsBucket.bucketName, {
            name: `${this.stackName}-BackupsBucketName`,
        });
        this.exportValue(this.uploadsBucket.bucketArn, {
            name: `${this.stackName}-UploadsBucketArn`,
        });
        this.exportValue(this.assetsBucket.bucketArn, {
            name: `${this.stackName}-AssetsBucketArn`,
        });
        this.exportValue(this.backupsBucket.bucketArn, {
            name: `${this.stackName}-BackupsBucketArn`,
        });
    }
}
exports.S3Stack = S3Stack;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiczMtc3RhY2suanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi9zcmMvc3RhY2tzL3MzLXN0YWNrLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLDZDQUFzRTtBQUN0RSx5REFBMkM7QUFDM0MsdURBQXlDO0FBUXpDLE1BQWEsT0FBUSxTQUFRLG1CQUFLO0lBQ2pDLDRFQUE0RTtJQUM1RCxhQUFhLENBQVk7SUFDekMsNEVBQTRFO0lBQzVELFlBQVksQ0FBWTtJQUN4Qyw0RUFBNEU7SUFDNUQsYUFBYSxDQUFZO0lBRXpDLFlBQVksS0FBZ0IsRUFBRSxFQUFVLEVBQUUsS0FBbUI7UUFDNUQsS0FBSyxDQUFDLEtBQUssRUFBRSxFQUFFLEVBQUUsS0FBSyxDQUFDLENBQUM7UUFFeEIsTUFBTSxFQUFFLFdBQVcsRUFBRSxPQUFPLEVBQUUsR0FBRyxLQUFLLENBQUM7UUFDdkMsTUFBTSxNQUFNLEdBQUcsV0FBVyxLQUFLLE1BQU0sQ0FBQztRQUV0Qyx5Q0FBeUM7UUFDekMsSUFBSSxDQUFDLGFBQWEsR0FBRyxJQUFJLEVBQUUsQ0FBQyxNQUFNLENBQUMsSUFBSSxFQUFFLGVBQWUsRUFBRTtZQUN6RCxVQUFVLEVBQUUsR0FBRyxPQUFPLElBQUksV0FBVyxVQUFVLENBQUMsV0FBVyxFQUFFO1lBQzdELFNBQVMsRUFBRSxNQUFNO1lBQ2pCLFVBQVUsRUFBRSxNQUFNO2dCQUNqQixDQUFDLENBQUMsRUFBRSxDQUFDLGdCQUFnQixDQUFDLFdBQVc7Z0JBQ2pDLENBQUMsQ0FBQyxFQUFFLENBQUMsZ0JBQWdCLENBQUMsVUFBVTtZQUNqQyxpQkFBaUIsRUFBRSxFQUFFLENBQUMsaUJBQWlCLENBQUMsU0FBUztZQUNqRCxhQUFhLEVBQUUsTUFBTSxDQUFDLENBQUMsQ0FBQywyQkFBYSxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsMkJBQWEsQ0FBQyxPQUFPO1lBQ3BFLGlCQUFpQixFQUFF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QUM3QyxJQUFJLEVBQUUsR0FBRyxJQUFJLENBQUMsU0FBUyxrQkFBa0I7U0FDekMsQ0FBQyxDQUFDO1FBRUgsSUFBSSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsYUFBYSxDQUFDLFNBQVMsRUFBRTtZQUM5QyxJQUFJLEVBQUUsR0FBRyxJQUFJLENBQUMsU0FBUyxtQkFBbUI7U0FDMUMsQ0FBQyxDQUFDO0lBQ0osQ0FBQztDQUNEO0FBbkxELDBCQW1MQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IER1cmF0aW9uLFJlbW92YWxQb2xpY3ksU3RhY2ssU3RhY2tQcm9wcyB9IGZyb20gJ2F3cy1jZGstbGliJztcbmltcG9ydCAqIGFzIGlhbSBmcm9tICdhd3MtY2RrLWxpYi9hd3MtaWFtJztcbmltcG9ydCAqIGFzIHMzIGZyb20gJ2F3cy1jZGstbGliL2F3cy1zMyc7XG5pbXBvcnQgeyBDb25zdHJ1Y3QgfSBmcm9tICdjb25zdHJ1Y3RzJztcblxuZXhwb3J0IGludGVyZmFjZSBTM1N0YWNrUHJvcHMgZXh0ZW5kcyBTdGFja1Byb3BzIHtcbiAgZW52aXJvbm1lbnQ6ICdkZXYnIHwgJ3Byb2QnIHwgJ3N0YWdpbmcnO1xuICBhcHBOYW1lOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjbGFzcyBTM1N0YWNrIGV4dGVuZHMgU3RhY2sge1xuXHQvLyBiaW9tZS1pZ25vcmUgbGludC9udXJzZXJ5L3VzZUNvbnNpc3RlbnRNZW1iZXJBY2Nlc3NpYmlsaXR5OiA8ZXhwbGFuYXRpb24+XG5cdHB1YmxpYyByZWFkb25seSB1cGxvYWRzQnVja2V0OiBzMy5CdWNrZXQ7XG5cdC8vIGJpb21lLWlnbm9yZSBsaW50L251cnNlcnkvdXNlQ29uc2lzdGVudE1lbWJlckFjY2Vzc2liaWxpdHk6IDxleHBsYW5hdGlvbj5cblx0cHVibGljIHJlYWRvbmx5IGFzc2V0c0J1Y2tldDogczMuQnVja2V0O1xuXHQvLyBiaW9tZS1pZ25vcmUgbGludC9udXJzZXJ5L3VzZUNvbnNpc3RlbnRNZW1iZXJBY2Nlc3NpYmlsaXR5OiA8ZXhwbGFuYXRpb24+XG5cdHB1YmxpYyByZWFkb25seSBiYWNrdXBzQnVja2V0OiBzMy5CdWNrZXQ7XG5cblx0Y29uc3RydWN0b3Ioc2NvcGU6IENvbnN0cnVjdCwgaWQ6IHN0cmluZywgcHJvcHM6IFMzU3RhY2tQcm9wcykge1xuXHRcdHN1cGVyKHNjb3BlLCBpZCwgcHJvcHMpO1xuXG5cdFx0Y29uc3QgeyBlbnZpcm9ubWVudCwgYXBwTmFtZSB9ID0gcHJvcHM7XG5cdFx0Y29uc3QgaXNQcm9kID0gZW52aXJvbm1lbnQgPT09IFwicHJvZFwiO1xuXG5cdFx0Ly8gVXBsb2FkcyBidWNrZXQgZm9yIHVzZXItdXBsb2FkZWQgZmlsZXNcblx0XHR0aGlzLnVwbG9hZHNCdWNrZXQgPSBuZXcgczMuQnVja2V0KHRoaXMsIFwiVXBsb2Fkc0J1Y2tldFwiLCB7XG5cdFx0XHRidWNrZXROYW1lOiBgJHthcHBOYW1lfS0ke2Vudmlyb25tZW50fS11cGxvYWRzYC50b0xvd2VyQ2FzZSgpLFxuXHRcdFx0dmVyc2lvbmVkOiBpc1Byb2QsXG5cdFx0XHRlbmNyeXB0aW9uOiBpc1Byb2Rcblx0XHRcdFx0PyBzMy5CdWNrZXRFbmNyeXB0aW9uLktNU19NQU5BR0VEXG5cdFx0XHRcdDogczMuQnVja2V0RW5jcnlwdGlvbi5TM19NQU5BR0VELFxuXHRcdFx0YmxvY2tQdWJsaWNBY2Nlc3M6IHMzLkJsb2NrUHVibGljQWNjZXNzLkJMT0NLX0FMTCxcblx0XHRcdHJlbW92YWxQb2xpY3k6IGlzUHJvZCA/IFJlbW92YWxQb2xpY3kuUkVUQUlOIDogUmVtb3ZhbFBvbGljeS5ERVNUUk9ZLFxuXHRcdFx0YXV0b0RlbGV0ZU9iamVjdHM6ICFpc1Byb2QsXG5cdFx0XHRsaWZlY3ljbGVSdWxlczogW1xuXHRcdFx0XHR7XG5cdFx0XHRcdFx0aWQ6IFwiZGVsZXRlLWluY29tcGxldGUtdXBsb2Fkc1wiLFxuXHRcdFx0XHRcdGFib3J0SW5jb21wbGV0ZU11bHRpcGFydFVwbG9hZEFmdGVyOiBEdXJhdGlvbi5kYXlzKDcpLFxuXHRcdFx0XHR9LFxuXHRcdFx0XHR7XG5cdFx0XHRcdFx0aWQ6IFwidHJhbnNpdGlvbi1vbGQtdmVyc2lvbnNcIixcblx0XHRcdFx0XHRub25jdXJyZW50VmVyc2lvblRyYW5zaXRpb25zOiBpc1Byb2Rcblx0XHRcdFx0XHRcdD8gW1xuXHRcdFx0XHRcdFx0XHRcdHtcblx0XHRcdFx0XHRcdFx0XHRcdHN0b3JhZ2VDbGFzczogczMuU3RvcmFnZUNsYXNzLklORlJFUVVFTlRfQUNDRVNTLFxuXHRcdFx0XHRcdFx0XHRcdFx0dHJhbnNpdGlvbkFmdGVyOiBEdXJhdGlvbi5kYXlzKDMwKSxcblx0XHRcdFx0XHRcdFx0XHR9LFxuXHRcdFx0XHRcdFx0XHRcdHtcblx0XHRcdFx0XHRcdFx0XHRcdHN0b3JhZ2VDbGFzczogczMuU3RvcmFnZUNsYXNzLkdMQUNJRVIsXG5cdFx0XHRcdFx0XHRcdFx0XHR0cmFuc2l0aW9uQWZ0ZXI6IER1cmF0aW9uLmRheXMoOTApLFxuXHRcdFx0XHRcdFx0XHRcdH0sXG5cdFx0XHRcdFx0XHRcdF1cblx0XHRcdFx0XHRcdDogW10sXG5cdFx0XHRcdFx0bm9uY3VycmVudFZlcnNpb25FeHBpcmF0aW9uOiBEdXJhdGlvbi5kYXlzKGlzUHJvZCA/IDM2NSA6IDMwKSxcblx0XHRcdFx0fSxcblx0XHRcdF0sXG5cdFx0XHRjb3JzOiBbXG5cdFx0XHRcdHtcblx0XHRcdFx0XHRhbGxvd2VkTWV0aG9kczogW1xuXHRcdFx0XHRcdFx0czMuSHR0cE1ldGhvZHMuR0VULFxuXHRcdFx0XHRcdFx0czMuSHR0cE1ldGhvZHMuUFVULFxuXHRcdFx0XHRcdFx0czMuSHR0cE1ldGhvZHMuUE9TVCxcblx0XHRcdFx0XHRcdHMzLkh0dHBNZXRob2RzLkRFTEVURSxcblx0XHRcdFx0XHRcdHMzLkh0dHBNZXRob2RzLkhFQUQsXG5cdFx0XHRcdFx0XSxcblx0XHRcdFx0XHRhbGxvd2VkT3JpZ2luczogaXNQcm9kXG5cdFx0XHRcdFx0XHQ/IFtcImh0dHBzOi8vYmlsbGlxLWFpLmNvbVwiLCBcImh0dHBzOi8vd3d3LmJpbGxpcS1haS5jb21cIl1cblx0XHRcdFx0XHRcdDogW1wiaHR0cDovL2xvY2FsaG9zdDozMDAwXCIsIFwiaHR0cDovL2xvY2FsaG9zdDozMDAxXCJdLFxuXHRcdFx0XHRcdGFsbG93ZWRIZWFkZXJzOiBbXCIqXCJdLFxuXHRcdFx0XHRcdGV4cG9zZWRIZWFkZXJzOiBbXCJFVGFnXCIsIFwieC1hbXotc2VydmVyLXNpZGUtZW5jcnlwdGlvblwiXSxcblx0XHRcdFx0XHRtYXhBZ2U6IDMwMDAsXG5cdFx0XHRcdH0sXG5cdFx0XHRdLFxuXHRcdH0pO1xuXG5cdFx0dGhpcy5hc3NldHNCdWNrZXQgPSBuZXcgczMuQnVja2V0KHRoaXMsIFwiQXNzZXRzQnVja2V0XCIsIHtcblx0XHRcdGJ1Y2tldE5hbWU6IGAke2FwcE5hbWV9LSR7ZW52aXJvbm1lbnR9LWFzc2V0c2AudG9Mb3dlckNhc2UoKSxcblx0XHRcdHZlcnNpb25lZDogZmFsc2UsXG5cdFx0XHRlbmNyeXB0aW9uOiBzMy5CdWNrZXRFbmNyeXB0aW9uLlMzX01BTkFHRUQsXG5cdFx0XHRibG9ja1B1YmxpY0FjY2VzczogbmV3IHMzLkJsb2NrUHVibGljQWNjZXNzKHtcblx0XHRcdFx0YmxvY2tQdWJsaWNBY2xzOiBmYWxzZSxcblx0XHRcdFx0YmxvY2tQdWJsaWNQb2xpY3k6IGZhbHNlLFxuXHRcdFx0XHRpZ25vcmVQdWJsaWNBY2xzOiBmYWxzZSxcblx0XHRcdFx0cmVzdHJpY3RQdWJsaWNCdWNrZXRzOiBmYWxzZSxcblx0XHRcdH0pLFxuXHRcdFx0cmVtb3ZhbFBvbGljeTogaXNQcm9kID8gUmVtb3ZhbFBvbGljeS5SRVRBSU4gOiBSZW1vdmFsUG9saWN5LkRFU1RST1ksXG5cdFx0XHRhdXRvRGVsZXRlT2JqZWN0czogIWlzUHJvZCxcblx0XHRcdHB1YmxpY1JlYWRBY2Nlc3M6IHRydWUsXG5cdFx0XHR3ZWJzaXRlSW5kZXhEb2N1bWVudDogXCJpbmRleC5odG1sXCIsXG5cdFx0XHR3ZWJzaXRlRXJyb3JEb2N1bWVudDogXCJlcnJvci5odG1sXCIsXG5cdFx0XHRsaWZlY3ljbGVSdWxlczogW1xuXHRcdFx0XHR7XG5cdFx0XHRcdFx0aWQ6IFwiZGVsZXRlLW9sZC1hc3NldHNcIixcblx0XHRcdFx0XHRleHBpcmF0aW9uOiBEdXJhdGlvbi5kYXlzKGlzUHJvZCA/IDkwIDogNyksXG5cdFx0XHRcdH0sXG5cdFx0XHRdLFxuXHRcdH0pO1xuXG5cdFx0dGhpcy5iYWNrdXBzQnVja2V0ID0gbmV3IHMzLkJ1Y2tldCh0aGlzLCBcIkJhY2t1cHNCdWNrZXRcIiwge1xuXHRcdFx0YnVja2V0TmFtZTogYCR7YXBwTmFtZX0tJHtlbnZpcm9ubWVudH0tYmFja3Vwc2AudG9Mb3dlckNhc2UoKSxcblx0XHRcdHZlcnNpb25lZDogdHJ1ZSxcblx0XHRcdGVuY3J5cHRpb246IHMzLkJ1Y2tldEVuY3J5cHRpb24uS01TX01BTkFHRUQsXG5cdFx0XHRibG9ja1B1YmxpY0FjY2VzczogczMuQmxvY2tQdWJsaWNBY2Nlc3MuQkxPQ0tfQUxMLFxuXHRcdFx0cmVtb3ZhbFBvbGljeTogUmVtb3ZhbFBvbGljeS5SRVRBSU4sIFxuXHRcdFx0bGlmZWN5Y2xlUnVsZXM6IFtcblx0XHRcdFx0e1xuXHRcdFx0XHRcdGlkOiBcInRyYW5zaXRpb24tdG8tZ2xhY2llclwiLFxuXHRcdFx0XHRcdHRyYW5zaXRpb25zOiBbXG5cdFx0XHRcdFx0XHR7XG5cdFx0XHRcdFx0XHRcdHN0b3JhZ2VDbGFzczogczMuU3RvcmFnZUNsYXNzLkdMQUNJRVIsXG5cdFx0XHRcdFx0XHRcdHRyYW5zaXRpb25BZnRlcjogRHVyYXRpb24uZGF5cygzMCksXG5cdFx0XHRcdFx0XHR9LFxuXHRcdFx0XHRcdFx0e1xuXHRcdFx0XHRcdFx0XHRzdG9yYWdlQ2xhc3M6IHMzLlN0b3JhZ2VDbGFzcy5ERUVQX0FSQ0hJVkUsXG5cdFx0XHRcdFx0XHRcdHRyYW5zaXRpb25BZnRlcjogRHVyYXRpb24uZGF5cygxODApLFxuXHRcdFx0XHRcdFx0fSxcblx0XHRcdFx0XHRdLFxuXHRcdFx0XHR9LFxuXHRcdFx0XSxcblx0XHR9KTtcblxuXHRcdHRoaXMuYWRkQnVja2V0UG9saWNpZXMoKTtcblxuXHRcdHRoaXMuZXhwb3J0VmFsdWVzKCk7XG5cdH1cblxuXHRwcml2YXRlIGFkZEJ1Y2tldFBvbGljaWVzKCkge1xuXHRcdHRoaXMudXBsb2Fkc0J1Y2tldC5hZGRUb1Jlc291cmNlUG9saWN5KFxuXHRcdFx0bmV3IGlhbS5Qb2xpY3lTdGF0ZW1lbnQoe1xuXHRcdFx0XHRzaWQ6IFwiRGVueUluc2VjdXJlQ29ubmVjdGlvbnNcIixcblx0XHRcdFx0ZWZmZWN0OiBpYW0uRWZmZWN0LkRFTlksXG5cdFx0XHRcdHByaW5jaXBhbHM6IFtuZXcgaWFtLkFueVByaW5jaXBhbCgpXSxcblx0XHRcdFx0YWN0aW9uczogW1wiczM6KlwiXSxcblx0XHRcdFx0cmVzb3VyY2VzOiBbXG5cdFx0XHRcdFx0dGhpcy51cGxvYWRzQnVja2V0LmJ1Y2tldEFybixcblx0XHRcdFx0XHRgJHt0aGlzLnVwbG9hZHNCdWNrZXQuYnVja2V0QXJufS8qYCxcblx0XHRcdFx0XSxcblx0XHRcdFx0Y29uZGl0aW9uczoge1xuXHRcdFx0XHRcdEJvb2w6IHtcblx0XHRcdFx0XHRcdFwiYXdzOlNlY3VyZVRyYW5zcG9ydFwiOiBcImZhbHNlXCIsXG5cdFx0XHRcdFx0fSxcblx0XHRcdFx0fSxcblx0XHRcdH0pXG5cdFx0KTtcblxuXHRcdHRoaXMuYmFja3Vwc0J1Y2tldC5hZGRUb1Jlc291cmNlUG9saWN5KFxuXHRcdFx0bmV3IGlhbS5Qb2xpY3lTdGF0ZW1lbnQoe1xuXHRcdFx0XHRzaWQ6IFwiRGVueUluc2VjdXJlQ29ubmVjdGlvbnNcIixcblx0XHRcdFx0ZWZmZWN0OiBpYW0uRWZmZWN0LkRFTlksXG5cdFx0XHRcdHByaW5jaXBhbHM6IFtuZXcgaWFtLkFueVByaW5jaXBhbCgpXSxcblx0XHRcdFx0YWN0aW9uczogW1wiczM6KlwiXSxcblx0XHRcdFx0cmVzb3VyY2VzOiBbXG5cdFx0XHRcdFx0dGhpcy5iYWNrdXBzQnVja2V0LmJ1Y2tldEFybixcblx0XHRcdFx0XHRgJHt0aGlzLmJhY2t1cHNCdWNrZXQuYnVja2V0QXJufS8qYCxcblx0XHRcdFx0XSxcblx0XHRcdFx0Y29uZGl0aW9uczoge1xuXHRcdFx0XHRcdEJvb2w6IHtcblx0XHRcdFx0XHRcdFwiYXdzOlNlY3VyZVRyYW5zcG9ydFwiOiBcImZhbHNlXCIsXG5cdFx0XHRcdFx0fSxcblx0XHRcdFx0fSxcblx0XHRcdH0pXG5cdFx0KTtcblx0fVxuXG5cdHByaXZhdGUgZXhwb3J0VmFsdWVzKCkge1xuXHRcdHRoaXMuZXhwb3J0VmFsdWUodGhpcy51cGxvYWRzQnVja2V0LmJ1Y2tldE5hbWUsIHtcblx0XHRcdG5hbWU6IGAke3RoaXMuc3RhY2tOYW1lfS1VcGxvYWRzQnVja2V0TmFtZWAsXG5cdFx0fSk7XG5cblx0XHR0aGlzLmV4cG9ydFZhbHVlKHRoaXMuYXNzZXRzQnVja2V0LmJ1Y2tldE5hbWUsIHtcblx0XHRcdG5hbWU6IGAke3RoaXMuc3RhY2tOYW1lfS1Bc3NldHNCdWNrZXROYW1lYCxcblx0XHR9KTtcblxuXHRcdHRoaXMuZXhwb3J0VmFsdWUodGhpcy5iYWNrdXBzQnVja2V0LmJ1Y2tldE5hbWUsIHtcblx0XHRcdG5hbWU6IGAke3RoaXMuc3RhY2tOYW1lfS1CYWNrdXBzQnVja2V0TmFtZWAsXG5cdFx0fSk7XG5cblx0XHR0aGlzLmV4cG9ydFZhbHVlKHRoaXMudXBsb2Fkc0J1Y2tldC5idWNrZXRBcm4sIHtcblx0XHRcdG5hbWU6IGAke3RoaXMuc3RhY2tOYW1lfS1VcGxvYWRzQnVja2V0QXJuYCxcblx0XHR9KTtcblxuXHRcdHRoaXMuZXhwb3J0VmFsdWUodGhpcy5hc3NldHNCdWNrZXQuYnVja2V0QXJuLCB7XG5cdFx0XHRuYW1lOiBgJHt0aGlzLnN0YWNrTmFtZX0tQXNzZXRzQnVja2V0QXJuYCxcblx0XHR9KTtcblxuXHRcdHRoaXMuZXhwb3J0VmFsdWUodGhpcy5iYWNrdXBzQnVja2V0LmJ1Y2tldEFybiwge1xuXHRcdFx0bmFtZTogYCR7dGhpcy5zdGFja05hbWV9LUJhY2t1cHNCdWNrZXRBcm5gLFxuXHRcdH0pO1xuXHR9XG59XG4iXX0=