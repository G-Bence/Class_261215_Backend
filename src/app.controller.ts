import { Controller, Get, Render, Patch, Param, Body } from '@nestjs/common';
import { AppService } from './app.service.js';
import { dogBreedDTO } from './dtos/dogBreed.dto.js'

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}
  
  @Get()
  findAll() {
    return this.appService.returnAll();
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updataDogDto: dogBreedDTO) {
    return this.appService;
  }
}
