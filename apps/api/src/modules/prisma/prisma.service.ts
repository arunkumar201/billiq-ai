import { db } from '@billiq/database';
import {
  Injectable,
  Logger,
  type OnModuleDestroy,
  type OnModuleInit,
} from '@nestjs/common';

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  private readonly prisma = db;
  private readonly logger = new Logger(PrismaService.name);

  async onModuleInit() {
    try {
      await this.prisma.$connect();
      this.logger.log('✅ Database connected successfully');
    } catch (error) {
      this.logger.error('❌ Failed to connect to database:', error);
      throw error;
    }
  }

  async onModuleDestroy() {
    try {
      await this.prisma.$disconnect();
      this.logger.log('✅ Database disconnected successfully');
    } catch (error) {
      this.logger.error('❌ Error disconnecting from database:', error);
    }
  }

  get client() {
    return this.prisma;
  }

  // Health check method
  async healthCheck() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return { status: 'healthy', timestamp: new Date() };
    } catch (error) {
      return {
        status: 'unhealthy',
        error: (error as any).message,
        timestamp: new Date(),
      };
    }
  }
  async findUserById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      include: {
        sessions: true,
        accounts: true,
      },
    });
  }

  async findUserByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
      include: {
        sessions: true,
        accounts: true,
      },
    });
  }

  async createUser(data: {
    name: string;
    email: string;
    emailVerified: boolean;
    image?: string;
    termsAccepted?: boolean;
  }) {
    return this.prisma.user.create({
      data: {
        ...data,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
  }

  async updateUser(
    id: string,
    data: Partial<{
      name: string;
      email: string;
      emailVerified: boolean;
      image: string;
      termsAccepted: boolean;
    }>,
  ) {
    return this.prisma.user.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    });
  }

  async deleteUser(id: string) {
    return this.prisma.user.delete({
      where: { id },
    });
  }
}
