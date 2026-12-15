import { Injectable } from '@nestjs/common';
import { PrismaService } from "./prisma/prisma.service.js";
import { dogBreedDTO } from './dtos/dogBreed.dto.js';

@Injectable()
export class AppService {
    constructor(private readonly db: PrismaService) {}

    returnAll(){
      return this.db.dogBreed.findMany()
    }

    update(id: number, dogBreed: dogBreedDTO ) {
      this.db.dogBreed.update({
        where: {
          id: id
        },
        data: {
          name: dogBreed.name.valueOf(),
          origin: dogBreed.origin.valueOf(),
          lifeSpan: dogBreed.lifeSpan.valueOf(),
          isGoodBehaving: dogBreed.isGoodBehaving.valueOf(),
          favoriteToys: dogBreed.favoriteToys.valueOf(),
          usualHight: dogBreed.usualHight.valueOf()
        }
      });
  }
}
