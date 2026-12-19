import { Test, TestingModule } from '@nestjs/testing';
import { FormatMappersService } from './format-mappers.service.js';

describe('FormatMappersService', () => {
  let service: FormatMappersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FormatMappersService],
    }).compile();

    service = module.get<FormatMappersService>(FormatMappersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
