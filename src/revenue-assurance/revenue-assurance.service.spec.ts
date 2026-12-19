import { Test, TestingModule } from '@nestjs/testing';
import { RevenueAssuranceService } from './revenue-assurance.service.js';

describe('RevenueAssuranceService', () => {
  let service: RevenueAssuranceService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RevenueAssuranceService],
    }).compile();

    service = module.get<RevenueAssuranceService>(RevenueAssuranceService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
