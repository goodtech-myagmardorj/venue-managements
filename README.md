# venue-managements

pnpm workspace monorepo.

```
apps/
  merchant/  Next.js — merchant-ийн удирдлага (port 3030). Railway дээрх одоогийн service
  admin/     Next.js — дотоод admin (port 3031)
  sites/     Next.js — merchant-уудын олон нийтийн сайт (port 3032)
  api/       NestJS API (port 4000, одоогоор зөвхөн GET /health)
packages/
  ui/        shadcn component, theme (globals.css), hooks, cn  -> @venue/ui
  shell/     sidebar, header, nav, auth (login, signup), ComingSoon -> @venue/shell
tsconfig.base.json  бүх апп, package-ийн нийтлэг TS тохиргоо
```

## Ажиллуулах

```bash
pnpm install          # root дээр нэг л удаа
pnpm dev              # бүх апп зэрэг
pnpm dev:merchant     # http://localhost:3030
pnpm dev:admin        # http://localhost:3031
pnpm dev:sites        # http://localhost:3032
pnpm dev:api          # http://localhost:4000/health
pnpm build | lint | typecheck
```

Нэг апп руу package нэмэх: `pnpm --filter @venue/merchant add <package>`

shadcn component нэмэх (бүх апп-д хуваалцагдана):
`cd packages/ui && pnpm dlx shadcn@latest add <component>`

## Railway

Тохиргоо Railway-ийн UI дээр, service бүрийн Settings-д байна (railway.json ашиглахгүй,
Railway "Config as Code"-ийг 2027-01-01-нд зогсооно). Service бүр repo-ийн root-оос build хийнэ.

| Тохиргоо | merchant | admin |
| --- | --- | --- |
| Root Directory | хоосон | хоосон |
| Build Command | `pnpm --filter @venue/merchant build` | `pnpm --filter @venue/admin build` |
| Start Command | `pnpm --filter @venue/merchant start` | `pnpm --filter @venue/admin start` |
| Watch Paths | `/apps/merchant/**` + доорх | `/apps/admin/**` + доорх |

Watch Paths-д бүх service дээр нэмэх: `/packages/**`, `/package.json`, `/pnpm-lock.yaml`,
`/pnpm-workspace.yaml`, `/tsconfig.base.json`.

sites, api-д service үүсгэхдээ мөн адил, зөвхөн нэрийг нь солино (api: Healthcheck Path `/health`).
