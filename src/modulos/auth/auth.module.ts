import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsuariosModule } from '../usuarios/usuarios.module';

@Module({
  imports: [
    UsuariosModule, // Importamos el módulo de usuarios para usar su servicio
    JwtModule.register({
      global: true, // Lo hacemos global para usarlo luego en los guards
      secret: process.env.JWT_SECRET || 'mi_clave_secreta_super_segura_jigcomp',
      signOptions: { expiresIn: '1h' }, // El token durará 1 hora
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}