import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './entities/service.entity';
import { CreateServiceDto } from './dto/create-service.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private readonly serviceRepository: Repository<Service>,
    private readonly usersService: UsersService,
  ) {}

  async findAll(): Promise<Service[]> {
    return this.serviceRepository.find({
      relations: { provider: true },
    });
  }

  async create(createServiceDto: CreateServiceDto, providerId: number): Promise<Service> {
    const provider = await this.usersService.findOneById(providerId);
    if (!provider) {
      throw new NotFoundException('Proveedor no encontrado');
    }
    const service = this.serviceRepository.create({
      ...createServiceDto,
      provider,
    });
    return this.serviceRepository.save(service);
  }
}
