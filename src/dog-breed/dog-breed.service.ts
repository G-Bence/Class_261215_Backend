import { Injectable } from '@nestjs/common';
import { CreateDogBreedDto } from './dto/create-dog-breed.dto.js';
import { UpdateDogBreedDto } from './dto/update-dog-breed.dto.js';

@Injectable()
export class DogBreedService {
  create(createDogBreedDto: CreateDogBreedDto) {
    return 'This action adds a new dogBreed';
  }

  findAll() {
    return `This action returns all dogBreed`;
  }

  findOne(id: number) {
    return `This action returns a #${id} dogBreed`;
  }

  update(id: number, updateDogBreedDto: UpdateDogBreedDto) {
    return `This action updates a #${id} dogBreed`;
  }

  remove(id: number) {
    return `This action removes a #${id} dogBreed`;
  }
}
