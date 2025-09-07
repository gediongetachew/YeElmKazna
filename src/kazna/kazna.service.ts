import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class KaznaService {
  constructor(private readonly databaseService: DatabaseService) {}

  async create(createKaznaDto: Prisma.KaznaCreateInput) {
    return this.databaseService.kazna.create({
      data: createKaznaDto,
    });
  }

  async createQuestion(question: Prisma.RequestedFatwasCreateInput) {
    return this.databaseService.requestedFatwas.create({
      data: question,
    });
  }

  async findAllQuestions() {
    return this.databaseService.requestedFatwas.findMany();
  }
  async findOneQuestion(id: number) {
    return this.databaseService.requestedFatwas.findUnique({
      where: {
        id,
      },
    });
  }

  async findCategory(category: string) {
    return this.databaseService.kazna.findMany({
      where: {
        category,
      },
    });
  }
  async findQuestionsByCategory(category: string) {
    return this.databaseService.requestedFatwas.findMany({
      where: {
        category,
      },
    });
  }

  async findAll() {
    return this.databaseService.kazna.findMany();
  }

  async findOne(id: number) {
    return this.databaseService.kazna.findUnique({
      where: {
        id,
      },
    });
  }

  update(id: number, updateKaznaDto: Prisma.KaznaUpdateInput) {
    return this.databaseService.kazna.update({
      where: {
        id,
      },
      data: updateKaznaDto,
    });
  }

  remove(id: number) {
    return this.databaseService.kazna.delete({
      where: {
        id,
      },
    });
  }
}
