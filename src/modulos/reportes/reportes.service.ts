import { Injectable } from '@nestjs/common';
import { ProyectosService } from '../proyectos/proyectos.service';
import { Response } from 'express';
import PDFDocument = require('pdfkit');

@Injectable()
export class ReportesService {
  constructor(private proyectosService: ProyectosService) {}

  async generarReporteProyecto(id: number, res: Response) {
    
    const proyecto = await this.proyectosService.findOne(id);

    
    const doc = new PDFDocument({ margin: 50 });

    
    doc.pipe(res);

    
    doc.fontSize(20).font('Helvetica-Bold').text('JigComp Soluciones Informáticas', { align: 'center' });
    doc.moveDown(0.5);
    doc.fontSize(14).font('Helvetica').text('Reporte de Estado de Proyecto', { align: 'center' });
    doc.moveDown(2);

   
    doc.fontSize(12).font('Helvetica-Bold').text('ID del Proyecto: ', { continued: true }).font('Helvetica').text(`${proyecto.id}`);
    doc.font('Helvetica-Bold').text('Nombre: ', { continued: true }).font('Helvetica').text(proyecto.nombre);
    doc.font('Helvetica-Bold').text('Estado: ', { continued: true }).font('Helvetica').text(proyecto.estado);
    
    if (proyecto.cliente) {
      doc.font('Helvetica-Bold').text('Cliente Asociado: ', { continued: true }).font('Helvetica').text(proyecto.cliente.nombre);
    } else {
      doc.font('Helvetica-Bold').text('Cliente Asociado: ', { continued: true }).font('Helvetica').text('Proyecto Interno');
    }
    
    doc.moveDown(2);

    
    doc.fontSize(14).font('Helvetica-Bold').text('Detalle de Tareas');
    doc.moveDown(1);

    if (proyecto.tareas && proyecto.tareas.length > 0) {
      proyecto.tareas.forEach((tarea, index) => {
        doc.fontSize(12).font('Helvetica-Bold').text(`${index + 1}. ${tarea.descripcion}`);
        doc.font('Helvetica').text(`    Estado actual: ${tarea.estado}`);
        doc.moveDown(0.5);
      });
    } else {
      doc.fontSize(12).font('Helvetica-Oblique').text('No hay tareas registradas para este proyecto.');
    }

    
    doc.moveDown(3);
    const fecha = new Date().toLocaleDateString('es-AR');
    doc.fontSize(10).font('Helvetica').text(`Documento generado el: ${fecha}`, { align: 'center' });

    
    doc.end();
  }
}