import { Test, TestingModule } from '@nestjs/testing';
import { ConnectorFrameworkService } from './connector-framework.service.js';

describe('ConnectorFrameworkService', () => {
  let service: ConnectorFrameworkService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ConnectorFrameworkService],
    }).compile();

    service = module.get<ConnectorFrameworkService>(ConnectorFrameworkService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
