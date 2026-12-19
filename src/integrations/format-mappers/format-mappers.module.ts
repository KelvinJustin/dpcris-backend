import { Module } from '@nestjs/common';
import { FormatMappersService } from './format-mappers.service.js';

@Module({
  providers: [FormatMappersService]
})
export class FormatMappersModule {}
