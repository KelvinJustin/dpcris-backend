import { Module } from '@nestjs/common';
import { RevenueAssuranceService } from './revenue-assurance.service.js';
import { RevenueAssuranceController } from './revenue-assurance.controller.js';

@Module({
  providers: [RevenueAssuranceService],
  controllers: [RevenueAssuranceController]
})
export class RevenueAssuranceModule {}
