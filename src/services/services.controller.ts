import { Controller, Post, Body, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ServicesService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('services')
@Controller('services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Publicar un nuevo servicio freelance (Requiere autenticación)' })
  @ApiResponse({ status: 201, description: 'El servicio ha sido creado con éxito.' })
  @ApiResponse({ status: 400, description: 'Datos de entrada no válidos.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async create(@Body() createServiceDto: CreateServiceDto, @Req() req: any) {
    const providerId = req.user.id;
    return this.servicesService.create(createServiceDto, providerId);
  }
}
