import { IsString, IsNotEmpty, IsEnum, IsOptional, IsNumber } from 'class-validator';
import { EstadoTarea } from '../../../enums/estados.enum';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTareaDto {
  @ApiProperty({ description: 'Descripción de la tarea (ej: Reparar placa, Configurar servidor)' })
  @IsString()
  @IsNotEmpty()
  descripcion!: string;

  @ApiProperty({ enum: EstadoTarea, required: false })
  @IsEnum(EstadoTarea)
  @IsOptional()
  estado?: EstadoTarea;

  @ApiProperty({ description: 'ID del proyecto al que pertenece la tarea' })
  @IsNumber()
  @IsNotEmpty()
  proyectoId!: number;
}