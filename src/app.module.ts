import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatsModule } from './cats/cat.module';
import { DatabaseModule } from './database/database.module';
import { EmployeeModule } from './employee2/employee.module';
import { NModule } from './n/n.module';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { KaznaModule } from './kazna/kazna.module';
import { UsersModule } from './users/users.module';
import { AutModule } from './aut/aut.module';

@Module({
  imports: [
    CatsModule,
    DatabaseModule,
    EmployeeModule,
    NModule,
    ThrottlerModule.forRoot({
      throttlers: [
        {
          name: 'short',
          ttl: 1000,
          limit: 3,
        },
        {
          name: 'long',
          ttl: 60000,
          limit: 100
        }
      ],
    }),
    KaznaModule,
    UsersModule,
    AutModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
