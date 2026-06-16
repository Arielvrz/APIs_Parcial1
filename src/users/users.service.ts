import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService implements OnModuleInit {
  private readonly logger = new Logger(UsersService.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async onModuleInit() {
    const userCount = await this.count();
    if (userCount === 0) {
      this.logger.log('No users found in database. Seeding default freelancer...');
      await this.create({
        email: 'test@freelance.com',
        password: 'password123',
        name: 'Freelancer Test',
      });
      this.logger.log('Default freelancer user seeded successfully: test@freelance.com / password123');
    }
  }

  async findOneByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { email } });
  }

  async findOneById(id: number): Promise<User | null> {
    return this.userRepository.findOne({ where: { id } });
  }

  async create(user: Partial<User>): Promise<User> {
    const newUser = this.userRepository.create(user);
    return this.userRepository.save(newUser);
  }

  async count(): Promise<number> {
    return this.userRepository.count();
  }
}
