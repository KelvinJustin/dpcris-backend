import { Module } from '@nestjs/common';
import { ComplianceRiskService } from './compliance-risk.service.js';
import { ComplianceRiskController } from './compliance-risk.controller.js';

@Module({
  providers: [ComplianceRiskService],
  controllers: [ComplianceRiskController]
})
export class ComplianceRiskModule {}
