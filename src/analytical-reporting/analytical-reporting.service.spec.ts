import { Test, TestingModule } from '@nestjs/testing';
import { AnalyticalReportingService } from './analytical-reporting.service.js';

describe('AnalyticalReportingService', () => {
  let service: AnalyticalReportingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AnalyticalReportingService],
    }).compile();

    service = module.get<AnalyticalReportingService>(AnalyticalReportingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
