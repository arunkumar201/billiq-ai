import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import type { CreateUserDto, UpdateUserDto } from './dto';

@Injectable()
export class UsersService {
  constructor(private readonly databaseService: PrismaService) {}

  async findById(id: string) {
    const user = await this.databaseService.findUserById(id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async findByEmail(email: string) {
    const user = await this.databaseService.findUserByEmail(email);
    if (!user) {
      throw new NotFoundException(`User with email ${email} not found`);
    }
    return user;
  }

  async create(createUserDto: CreateUserDto) {
    // Check if user already exists
    const existingUser = await this.databaseService.findUserByEmail(
      createUserDto.email,
    );
    if (existingUser) {
      throw new ConflictException(
        `User with email ${createUserDto.email} already exists`,
      );
    }

    return this.databaseService.createUser(createUserDto);
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    await this.findById(id); // Verify user exists

    // If email is being updated, check for conflicts
    if (updateUserDto.email) {
      const existingUser = await this.databaseService.findUserByEmail(
        updateUserDto.email,
      );
      if (existingUser && existingUser.id !== id) {
        throw new ConflictException(
          `User with email ${updateUserDto.email} already exists`,
        );
      }
    }

    return this.databaseService.updateUser(id, updateUserDto);
  }

  async delete(id: string) {
    await this.findById(id); // Verify user exists
    return this.databaseService.client.user.delete({
      where: { id },
    });
  }

  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      this.databaseService.client.user.findMany({
        skip,
        take: limit,
        include: {
          sessions: true,
          accounts: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.databaseService.client.user.count(),
    ]);

    return {
      data: users,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1,
      },
    };
  }
}
