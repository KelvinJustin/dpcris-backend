import { Test, TestingModule } from '@nestjs/testing';
import { LicensingConnectorService } from './licensing-connector.service.js';

describe('LicensingConnectorService', () => {
  let service: LicensingConnectorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LicensingConnectorService],
    }).compile();

    service = module.get<LicensingConnectorService>(LicensingConnectorService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
