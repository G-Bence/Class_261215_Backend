import { PartialType } from '@nestjs/mapped-types';
import { CreateDogBreedDto } from './create-dog-breed.dto.js';

export class UpdateDogBreedDto extends PartialType(CreateDogBreedDto) {}
