import { Test, TestingModule } from '@nestjs/testing';
import { KaznaController } from './kazna.controller';
import { KaznaService } from './kazna.service';

describe('KaznaController', () => {
  let controller: KaznaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [KaznaController],
      providers: [KaznaService],
    }).compile();

    controller = module.get<KaznaController>(KaznaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
