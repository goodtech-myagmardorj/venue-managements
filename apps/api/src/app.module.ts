import { Module } from "@nestjs/common"
import { HealthController } from "./health/health.controller"

// Root module. Шинэ feature module (merchants, bookings ...) энд imports-д нэмэгдэнэ.
@Module({
  imports: [],
  controllers: [HealthController],
})
export class AppModule {}
