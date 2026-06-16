import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsPositive, IsString, MinLength } from 'class-validator';

export class CreateServiceDto {
  @ApiProperty({
    description: 'Nombre o título del servicio profesional',
    example: 'Diseño de logo profesional',
  })
  @IsString({ message: 'El título debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'El título no puede estar vacío' })
  title: string;

  @ApiProperty({
    description: 'Categoría del servicio',
    example: 'Diseño',
  })
  @IsString({ message: 'La categoría debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'La categoría no puede estar vacía' })
  category: string;

  @ApiProperty({
    description: 'Descripción detallada de lo que incluye el servicio',
    example: 'Creación de logotipo vectorial en diferentes formatos con 3 propuestas.',
  })
  @IsString({ message: 'La descripción debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'La descripción no puede estar vacía' })
  @MinLength(10, { message: 'La descripción debe tener al menos 10 caracteres' })
  description: string;

  @ApiProperty({
    description: 'Precio estimado en dólares',
    example: 150.00,
  })
  @IsNumber({}, { message: 'El precio debe ser un número' })
  @IsPositive({ message: 'El precio debe ser un valor positivo' })
  price: number;
}
