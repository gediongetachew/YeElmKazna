import { Test, TestingModule } from '@nestjs/testing';
import { NController } from './n.controller';
import { NService } from './n.service';

describe('NController', () => {
  let controller: NController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NController],
      providers: [NService],
    }).compile();

    controller = module.get<NController>(NController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
