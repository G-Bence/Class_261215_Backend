import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DogBreedService } from './dog-breed.service.js';
import { CreateDogBreedDto } from './dto/create-dog-breed.dto.js';
import { UpdateDogBreedDto } from './dto/update-dog-breed.dto.js';

@Controller('dog-breed')
export class DogBreedController {
  constructor(private readonly dogBreedService: DogBreedService) {}

  @Post()
  create(@Body() createDogBreedDto: CreateDogBreedDto) {
    return this.dogBreedService.create(createDogBreedDto);
  }

  @Get()
  findAll() {
    return this.dogBreedService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.dogBreedService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDogBreedDto: UpdateDogBreedDto) {
    return this.dogBreedService.update(+id, updateDogBreedDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.dogBreedService.remove(+id);
  }
}
