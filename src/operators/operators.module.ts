import { Module } from '@nestjs/common';
import { AgentsModule } from './agents/agents.module.js';
import { OperatorsService } from './operators.service.js';
import { OperatorsController } from './operators.controller.js';

@Module({
  imports: [AgentsModule],
  providers: [OperatorsService],
  controllers: [OperatorsController]
})
export class OperatorsModule {}
