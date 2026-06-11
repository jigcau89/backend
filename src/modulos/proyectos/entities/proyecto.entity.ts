import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { EstadoProyecto } from '../../../enums/estados.enum';
import { Cliente } from '../../clientes/entities/cliente.entity';
import { Tarea } from '../../tareas/entities/tarea.entity'; 

@Entity('proyectos')
export class Proyecto {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nombre!: string;

  @Column({ type: 'enum', enum: EstadoProyecto, default: EstadoProyecto.ACTIVO })
  estado!: EstadoProyecto;

  
  @ManyToOne(() => Cliente, (cliente) => cliente.proyectos, { nullable: true })
  cliente!: Cliente;

  @OneToMany(() => Tarea, (tarea) => tarea.proyecto, { cascade: true })
  tareas!: Tarea[];
}