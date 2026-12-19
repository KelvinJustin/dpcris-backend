import { Test, TestingModule } from '@nestjs/testing';
import { IntegrationMonitorService } from './integration-monitor.service.js';

describe('IntegrationMonitorService', () => {
  let service: IntegrationMonitorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IntegrationMonitorService],
    }).compile();

    service = module.get<IntegrationMonitorService>(IntegrationMonitorService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
