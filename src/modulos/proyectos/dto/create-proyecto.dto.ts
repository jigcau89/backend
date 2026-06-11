import { IsString, IsNotEmpty, IsEnum, IsOptional, IsNumber } from 'class-validator';
import { EstadoProyecto } from '../../../enums/estados.enum';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProyectoDto {
  @ApiProperty({ description: 'Nombre del proyecto' })
  @IsString()
  @IsNotEmpty()
  nombre!: string;

  @ApiProperty({ enum: EstadoProyecto, required: false })
  @IsEnum(EstadoProyecto)
  @IsOptional()
  estado?: EstadoProyecto;

  @ApiProperty({ description: 'ID del cliente asociado (opcional para proyectos internos)', required: false })
  @IsNumber()
  @IsOptional()
  clienteId?: number;
}