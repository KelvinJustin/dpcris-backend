import { Test, TestingModule } from '@nestjs/testing';
import { FinancialConnectorController } from './financial-connector.controller.js';

describe('FinancialConnectorController', () => {
  let controller: FinancialConnectorController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FinancialConnectorController],
    }).compile();

    controller = module.get<FinancialConnectorController>(FinancialConnectorController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
