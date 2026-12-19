import { Test, TestingModule } from '@nestjs/testing';
import { ComplianceRiskController } from './compliance-risk.controller.js';

describe('ComplianceRiskController', () => {
  let controller: ComplianceRiskController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ComplianceRiskController],
    }).compile();

    controller = module.get<ComplianceRiskController>(ComplianceRiskController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
