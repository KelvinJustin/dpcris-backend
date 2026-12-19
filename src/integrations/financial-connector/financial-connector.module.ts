import { Module } from '@nestjs/common';
import { FinancialConnectorService } from './financial-connector.service.js';
import { FinancialConnectorController } from './financial-connector.controller.js';

@Module({
  providers: [FinancialConnectorService],
  controllers: [FinancialConnectorController]
})
export class FinancialConnectorModule {}
