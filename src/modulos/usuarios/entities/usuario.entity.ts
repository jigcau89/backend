import { Entity, PrimaryGeneratedColumn, Column, BeforeInsert, BeforeUpdate } from 'typeorm';
import { EstadoBasico } from '../../../enums/estados.enum';
import * as bcrypt from 'bcrypt';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  nombreUsuario!: string;

  @Column()
  clave!: string;

  @Column({ type: 'enum', enum: EstadoBasico, default: EstadoBasico.ACTIVO })
  estado!: EstadoBasico;

  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    if (this.clave) {
      const salt = await bcrypt.genSalt(10);
      this.clave = await bcrypt.hash(this.clave, salt);
    }
  }
}