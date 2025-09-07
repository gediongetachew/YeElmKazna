import { MiddlewareConsumer, Module, NestModule, RequestMethod } from "@nestjs/common";
import { CatsController } from "./cat.controller"
import { CatService } from "./cats.service";
import { LoggerMiddleware } from "src/common/middleware/logger.middleware";

@Module({
    controllers:[CatsController],
    providers:[CatService]
})
export class CatsModule implements NestModule{
   configure(consumer: MiddlewareConsumer) {
       consumer.apply(LoggerMiddleware).forRoutes({path:'cats', method: RequestMethod.GET})
   }
}