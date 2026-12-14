import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module"

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  // Railway PORT-оо өөрөө өгнө. Local дээр 4000 дээр ажиллана (web нь 3000).
  const port = Number(process.env.PORT ?? 4000)
  await app.listen(port)
  console.log(`API: http://localhost:${port}`)
}

void bootstrap()
