import { Test, TestingModule } from '@nestjs/testing';
import { RevenueAssuranceController } from './revenue-assurance.controller.js';

describe('RevenueAssuranceController', () => {
  let controller: RevenueAssuranceController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RevenueAssuranceController],
    }).compile();

    controller = module.get<RevenueAssuranceController>(RevenueAssuranceController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
