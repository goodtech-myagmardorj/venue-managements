import { Controller, Get } from "@nestjs/common"

// GET /health -> API амьд эсэхийг шалгах. Railway healthcheck-д ашиглана.
@Controller("health")
export class HealthController {
  @Get()
  check() {
    return { status: "ok" }
  }
}
