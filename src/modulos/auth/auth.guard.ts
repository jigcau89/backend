import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);
    
    if (!token) {
      throw new UnauthorizedException('Acceso denegado: Token no proporcionado');
    }
    
    try {
      // Verificamos el token usando la misma clave secreta del AuthModule
      const payload = await this.jwtService.verifyAsync(token, {
        secret: process.env.JWT_SECRET || 'mi_clave_secreta_super_segura_jigcomp',
      });
      
      // Adjuntamos los datos del usuario a la petición por si los controladores los necesitan
      request['user'] = payload;
    } catch {
      throw new UnauthorizedException('Acceso denegado: Token inválido o expirado');
    }
    return true;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    // El formato estándar es "Bearer <token>"
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}