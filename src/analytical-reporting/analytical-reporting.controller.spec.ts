import { Test, TestingModule } from '@nestjs/testing';
import { AnalyticalReportingController } from './analytical-reporting.controller.js';

describe('AnalyticalReportingController', () => {
  let controller: AnalyticalReportingController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AnalyticalReportingController],
    }).compile();

    controller = module.get<AnalyticalReportingController>(AnalyticalReportingController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
