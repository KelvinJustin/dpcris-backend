import { Test, TestingModule } from '@nestjs/testing';
import { LicensingConnectorController } from './licensing-connector.controller.js';

describe('LicensingConnectorController', () => {
  let controller: LicensingConnectorController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LicensingConnectorController],
    }).compile();

    controller = module.get<LicensingConnectorController>(LicensingConnectorController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
