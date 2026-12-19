import { Test, TestingModule } from '@nestjs/testing';
import { ComplianceRiskService } from './compliance-risk.service.js';

describe('ComplianceRiskService', () => {
  let service: ComplianceRiskService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ComplianceRiskService],
    }).compile();

    service = module.get<ComplianceRiskService>(ComplianceRiskService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
