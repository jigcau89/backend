import { IsString, IsNotEmpty, IsEnum, IsOptional, MinLength } from 'class-validator';
import { EstadoBasico } from '../../../enums/estados.enum';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUsuarioDto {
  @ApiProperty({ description: 'Nombre de usuario único' })
  @IsString()
  @IsNotEmpty()
  nombreUsuario!: string;

  @ApiProperty({ description: 'Contraseña en texto plano (se encriptará automáticamente)' })
  @IsString()
  @IsNotEmpty()
  @MinLength(6, { message: 'La clave debe tener al menos 6 caracteres' })
  clave!: string;

  @ApiProperty({ enum: EstadoBasico, required: false })
  @IsEnum(EstadoBasico)
  @IsOptional()
  estado?: EstadoBasico;
}