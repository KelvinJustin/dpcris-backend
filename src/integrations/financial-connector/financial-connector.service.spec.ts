import { Test, TestingModule } from '@nestjs/testing';
import { FinancialConnectorService } from './financial-connector.service.js';

describe('FinancialConnectorService', () => {
  let service: FinancialConnectorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FinancialConnectorService],
    }).compile();

    service = module.get<FinancialConnectorService>(FinancialConnectorService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
