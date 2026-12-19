import { Module } from '@nestjs/common';
import { SatisfactionService } from './satisfaction.service.js';
import { SatisfactionController } from './satisfaction.controller.js';

@Module({
  providers: [SatisfactionService],
  controllers: [SatisfactionController]
})
export class SatisfactionModule {}
