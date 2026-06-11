import { IsString, IsNotEmpty, IsEnum, IsOptional } from 'class-validator';
import { EstadoBasico } from '../../../enums/estados.enum';

export class CreateClienteDto {
  @IsString()
  @IsNotEmpty()
  nombre!: string;

  @IsEnum(EstadoBasico)
  @IsOptional()
  estado?: EstadoBasico;
}