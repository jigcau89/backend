import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsuariosService } from '../usuarios/usuarios.service';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { EstadoBasico } from '../../enums/estados.enum';

@Injectable()
export class AuthService {
  constructor(
    private usuariosService: UsuariosService,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto) {
    const { nombreUsuario, clave } = loginDto;

    // 1. Buscamos al usuario en la base de datos
    const usuario = await this.usuariosService.findByNombreUsuario(nombreUsuario);
    
    // Si no existe, o si está dado de baja, denegamos el acceso
    if (!usuario || usuario.estado === EstadoBasico.BAJA) {
      throw new UnauthorizedException('Credenciales inválidas o usuario inactivo');
    }

    // 2. Comparamos la contraseña enviada con la encriptada
    const claveCorrecta = await bcrypt.compare(clave, usuario.clave);
    if (!claveCorrecta) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    // 3. Generamos el Payload (los datos que viajarán dentro del token)
    const payload = { sub: usuario.id, username: usuario.nombreUsuario };

    // 4. Retornamos el token
    return {
      access_token: await this.jwtService.signAsync(payload),
      usuario: {
        id: usuario.id,
        nombreUsuario: usuario.nombreUsuario
      }
    };
  }
}