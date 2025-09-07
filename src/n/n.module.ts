import { Module } from '@nestjs/common';
import { NService } from './n.service';
import { NController } from './n.controller';

@Module({
  controllers: [NController],
  providers: [NService],
})
export class NModule {}
