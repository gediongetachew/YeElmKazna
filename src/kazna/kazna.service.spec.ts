import { Test, TestingModule } from '@nestjs/testing';
import { KaznaService } from './kazna.service';

describe('KaznaService', () => {
  let service: KaznaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [KaznaService],
    }).compile();

    service = module.get<KaznaService>(KaznaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
