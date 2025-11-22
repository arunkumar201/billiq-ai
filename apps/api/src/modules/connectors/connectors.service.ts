import { Injectable, Logger } from '@nestjs/common';
import { Connector } from '@prisma/client';
import { CacheService } from '../cache/cache.service';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ConnectorsService {
  private readonly logger = new Logger(ConnectorsService.name);
  private readonly CACHE_KEY = 'all_connectors';
  private readonly CACHE_TTL = 3600; // 1 hour

  constructor(
    private readonly prisma: PrismaService,
    private readonly cacheService: CacheService,
  ) {}

  async create(userId: string, data: any): Promise<Connector> {
    const connector = await this.prisma.connector.create({
      data: {
        ...data,
        userId,
      },
    });
    await this.cacheService.del(this.CACHE_KEY);
    return connector;
  }

  async findAll(userId: string): Promise<Connector[]> {
    const cached = await this.cacheService.get<Connector[]>(this.CACHE_KEY);
    if (cached) {
      return cached;
    }

    const connectors = await this.prisma.connector.findMany({
      where: {
        OR: [
          { isPublic: true },
          { userId },
        ],
      },
    });

    await this.cacheService.set(this.CACHE_KEY, connectors, this.CACHE_TTL);
    return connectors;
  }

  async findOne(id: string): Promise<Connector | null> {
    return this.prisma.connector.findUnique({
      where: { id },
    });
  }

  async update(id: string, data: any): Promise<Connector> {
    const connector = await this.prisma.connector.update({
      where: { id },
      data,
    });
    await this.cacheService.del(this.CACHE_KEY);
    return connector;
  }

  async remove(id: string): Promise<Connector> {
    const connector = await this.prisma.connector.delete({
      where: { id },
    });
    await this.cacheService.del(this.CACHE_KEY);
    return connector;
  }
}
