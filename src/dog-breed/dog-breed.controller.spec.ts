import { Test, TestingModule } from '@nestjs/testing';
import { DogBreedController } from './dog-breed.controller.js';
import { DogBreedService } from './dog-breed.service.js';

describe('DogBreedController', () => {
  let controller: DogBreedController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DogBreedController],
      providers: [DogBreedService],
    }).compile();

    controller = module.get<DogBreedController>(DogBreedController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
