import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseConfig } from './config/database.config';
import { ClientesModule } from './modulos/clientes/clientes.module';
import { ProyectosModule } from './modulos/proyectos/proyectos.module';
import { TareasModule } from './modulos/tareas/tareas.module';
import { UsuariosModule } from './modulos/usuarios/usuarios.module';
import { AuthModule } from './modulos/auth/auth.module';
import { ReportesModule } from './modulos/reportes/reportes.module';


@Module({
  imports: [
    TypeOrmModule.forRoot(databaseConfig),
    ClientesModule,
    ProyectosModule,
    TareasModule,
    UsuariosModule,
    AuthModule,
    ReportesModule,
    // ClientesModule,
    // ProyectosModule,
    // TareasModule,
    // AuthModule,
    // ReportesModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}