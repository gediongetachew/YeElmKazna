import { Module } from '@nestjs/common';
import { KaznaService } from './kazna.service';
import { KaznaController } from './kazna.controller';
import { DatabaseService } from 'src/database/database.service';
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports:[CacheModule.register({
    ttl:60000
  })],
  controllers: [KaznaController],
  providers: [KaznaService,DatabaseService],
})
export class KaznaModule {}
