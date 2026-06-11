import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProyectoDto } from './dto/create-proyecto.dto';
import { UpdateProyectoDto } from './dto/update-proyecto.dto';
import { Proyecto } from './entities/proyecto.entity';
import { Cliente } from '../clientes/entities/cliente.entity';
import { EstadoBasico } from '../../enums/estados.enum';

@Injectable()
export class ProyectosService {
  constructor(
    @InjectRepository(Proyecto)
    private proyectoRepository: Repository<Proyecto>,
    @InjectRepository(Cliente)
    private clienteRepository: Repository<Cliente>,
  ) {}

  async create(createProyectoDto: CreateProyectoDto) {
    const { clienteId, ...datosProyecto } = createProyectoDto;
    const nuevoProyecto = this.proyectoRepository.create(datosProyecto);

    if (clienteId) {
      const cliente = await this.clienteRepository.findOne({ where: { id: clienteId } });
      if (!cliente) {
        throw new NotFoundException(`Cliente con ID ${clienteId} no encontrado`);
      }
      
      if (cliente.estado !== EstadoBasico.ACTIVO) {
        throw new BadRequestException('Solo se puede asignar un proyecto a un cliente en estado Activo');
      }
      nuevoProyecto.cliente = cliente;
    }

    return this.proyectoRepository.save(nuevoProyecto);
  }

  findAll() {
    
    return this.proyectoRepository.find({ 
      relations: {
        cliente: true,
        tareas: true, 
      } 
    });
  }

  async findOne(id: number) {
    const proyecto = await this.proyectoRepository.findOne({ 
      where: { id },
      relations: {
        cliente: true,
        tareas: true, 
      } 
    });
    if (!proyecto) {
      throw new NotFoundException(`Proyecto con ID ${id} no encontrado`);
    }
    return proyecto;
  }

  async update(id: number, updateProyectoDto: UpdateProyectoDto) {
    const proyecto = await this.findOne(id);
    const { clienteId, ...datosProyecto } = updateProyectoDto;

    if (clienteId) {
      const cliente = await this.clienteRepository.findOne({ where: { id: clienteId } });
      if (!cliente) {
        throw new NotFoundException(`Cliente con ID ${clienteId} no encontrado`);
      }
      if (cliente.estado !== EstadoBasico.ACTIVO) {
        throw new BadRequestException('Solo se puede asignar un proyecto a un cliente en estado Activo');
      }
      proyecto.cliente = cliente;
    }

    Object.assign(proyecto, datosProyecto);
    return this.proyectoRepository.save(proyecto);
  }

  async remove(id: number) {
    const proyecto = await this.findOne(id);
    return this.proyectoRepository.remove(proyecto);
  }
}