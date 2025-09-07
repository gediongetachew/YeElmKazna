import { Test, TestingModule } from '@nestjs/testing';
import { NService } from './n.service';

describe('NService', () => {
  let service: NService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NService],
    }).compile();

    service = module.get<NService>(NService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
