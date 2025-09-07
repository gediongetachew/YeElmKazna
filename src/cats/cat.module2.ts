import { Controller, Injectable, MiddlewareConsumer, Module, NestModule, RequestMethod } from "@nestjs/common";
import { CatsService2 } from "./cat.service2";
import { catsController } from "./cat.controller2";
import { LoggerMiddleware } from "src/common/middleware/logger.middleware";

@Module({
    providers: [CatsService2],
    controllers: [catsController],
    exports: [CatsService2]
})
export class CatsModule2 implements NestModule {
    configure(consumer: MiddlewareConsumer) {
        consumer.apply(LoggerMiddleware).forRoutes({path: 'cats', method: RequestMethod.GET});
    }
}
