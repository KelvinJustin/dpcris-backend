import { Test, TestingModule } from '@nestjs/testing';
import { IntegrationMonitorController } from './integration-monitor.controller.js';

describe('IntegrationMonitorController', () => {
  let controller: IntegrationMonitorController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IntegrationMonitorController],
    }).compile();

    controller = module.get<IntegrationMonitorController>(IntegrationMonitorController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
