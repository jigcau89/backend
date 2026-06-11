import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { Cliente } from './entities/cliente.entity';
import { Proyecto } from '../proyectos/entities/proyecto.entity';

@Injectable()
export class ClientesService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,

   
    @InjectRepository(Proyecto)
    private readonly proyectoRepository: Repository<Proyecto>,
  ) {}

  create(createClienteDto: CreateClienteDto) {
    const nuevoCliente = this.clienteRepository.create(createClienteDto);
    return this.clienteRepository.save(nuevoCliente);
  }

  findAll() {
    return this.clienteRepository.find();
  }

  findOne(id: number) {
    return this.clienteRepository.findOneBy({ id });
  }

  
  async update(id: number, updateClienteDto: UpdateClienteDto) {
   
    if (updateClienteDto.estado === 'Baja') {
      const count = await this.proyectoRepository.count({ where: { cliente: { id } } });
      if (count > 0) {
        throw new BadRequestException('No se puede dar de baja al cliente porque tiene proyectos asignados');
      }
    }

    await this.clienteRepository.update(id, updateClienteDto);
    return this.findOne(id);
  }

  
  async remove(id: number) {
    const count = await this.proyectoRepository.count({ where: { cliente: { id } } });
    if (count > 0) {
      throw new BadRequestException('No se puede eliminar el cliente porque tiene proyectos asignados');
    }
    
    return this.clienteRepository.delete(id);
  }
}