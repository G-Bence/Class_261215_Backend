import { Test, TestingModule } from '@nestjs/testing';
import { DogBreedService } from './dog-breed.service.js';

describe('DogBreedService', () => {
  let service: DogBreedService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DogBreedService],
    }).compile();

    service = module.get<DogBreedService>(DogBreedService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
