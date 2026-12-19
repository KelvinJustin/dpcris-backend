import { Module } from '@nestjs/common';
import { TariffsService } from './tariffs.service.js';
import { TariffsController } from './tariffs.controller.js';

@Module({
  providers: [TariffsService],
  controllers: [TariffsController]
})
export class TariffsModule {}
