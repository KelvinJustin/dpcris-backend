import { Module } from '@nestjs/common';
import { AnalyticalReportingService } from './analytical-reporting.service.js';
import { AnalyticalReportingController } from './analytical-reporting.controller.js';

@Module({
  providers: [AnalyticalReportingService],
  controllers: [AnalyticalReportingController]
})
export class AnalyticalReportingModule {}
