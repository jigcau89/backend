import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { EstadoTarea } from '../../../enums/estados.enum';
import { Proyecto } from '../../proyectos/entities/proyecto.entity';

@Entity('tareas')
export class Tarea {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  descripcion!: string;

  @Column({ type: 'enum', enum: EstadoTarea, default: EstadoTarea.PENDIENTE })
  estado!: EstadoTarea;

  // Relación  con Proyecto
  @ManyToOne(() => Proyecto, (proyecto) => proyecto.tareas, { onDelete: 'CASCADE' })
  proyecto!: Proyecto;
}