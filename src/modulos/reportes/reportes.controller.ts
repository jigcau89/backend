import { Controller, Get, Param, Res, UseGuards } from '@nestjs/common';
import { ReportesService } from './reportes.service';
import type { Response } from 'express';
import { AuthGuard } from '../auth/auth.guard';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam } from '@nestjs/swagger';

@ApiTags('reportes')
@ApiBearerAuth()
@UseGuards(AuthGuard) 
@Controller('reportes')
export class ReportesController {
  constructor(private readonly reportesService: ReportesService) {}

  @Get('proyecto/:id')
  @ApiOperation({ summary: 'Descargar reporte PDF de un proyecto' })
  @ApiParam({ name: 'id', description: 'ID del proyecto a reportar' })
  async descargarReporte(@Param('id') id: string, @Res() res: Response) {
   
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename=reporte-proyecto-${id}.pdf`,
    });
    
    
    await this.reportesService.generarReporteProyecto(+id, res);
  }
}