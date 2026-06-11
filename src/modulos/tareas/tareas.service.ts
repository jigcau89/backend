import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTareaDto } from './dto/create-tarea.dto';
import { UpdateTareaDto } from './dto/update-tarea.dto';
import { Tarea } from './entities/tarea.entity';
import { Proyecto } from '../proyectos/entities/proyecto.entity';

@Injectable()
export class TareasService {
  constructor(
    @InjectRepository(Tarea)
    private tareaRepository: Repository<Tarea>,
    @InjectRepository(Proyecto)
    private proyectoRepository: Repository<Proyecto>,
  ) {}

  async create(createTareaDto: CreateTareaDto) {
    const { proyectoId, ...datosTarea } = createTareaDto;

    const proyecto = await this.proyectoRepository.findOne({ where: { id: proyectoId } });
    if (!proyecto) {
      throw new NotFoundException(`Proyecto con ID ${proyectoId} no encontrado`);
    }

    const nuevaTarea = this.tareaRepository.create({
      ...datosTarea,
      proyecto,
    });

    return this.tareaRepository.save(nuevaTarea);
  }

  findAll() {
    return this.tareaRepository.find({
      relations: { proyecto: true }
    });
  }

  async findOne(id: number) {
    const tarea = await this.tareaRepository.findOne({
      where: { id },
      relations: { proyecto: true }
    });
    if (!tarea) {
      throw new NotFoundException(`Tarea con ID ${id} no encontrada`);
    }
    return tarea;
  }

  async update(id: number, updateTareaDto: UpdateTareaDto) {
    const tarea = await this.findOne(id);
    const { proyectoId, ...datosTarea } = updateTareaDto;

    if (proyectoId) {
      const proyecto = await this.proyectoRepository.findOne({ where: { id: proyectoId } });
      if (!proyecto) {
        throw new NotFoundException(`Proyecto con ID ${proyectoId} no encontrado`);
      }
      tarea.proyecto = proyecto;
    }

    Object.assign(tarea, datosTarea);
    return this.tareaRepository.save(tarea);
  }

  async remove(id: number) {
    const tarea = await this.findOne(id);
    return this.tareaRepository.remove(tarea);
  }
}