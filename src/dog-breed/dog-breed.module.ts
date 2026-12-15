import { Module } from '@nestjs/common';
import { DogBreedService } from './dog-breed.service.js';
import { DogBreedController } from './dog-breed.controller.js';

@Module({
  controllers: [DogBreedController],
  providers: [DogBreedService],
})
export class DogBreedModule {}
