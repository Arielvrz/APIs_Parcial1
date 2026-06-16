import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ServicesService } from '../services/services.service';

@ApiTags('public')
@Controller('public')
export class PublicController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get('services')
  @ApiOperation({ summary: 'Obtener el catálogo público de servicios freelance' })
  @ApiResponse({ status: 200, description: 'Catálogo de servicios devuelto con éxito.' })
  async getServices() {
    const services = await this.servicesService.findAll();
    return services.map((service) => ({
      id: service.id,
      title: service.title,
      category: service.category,
      description: service.description,
      price: service.price,
      freelancer: service.provider ? service.provider.name : 'No asignado',
    }));
  }
}
