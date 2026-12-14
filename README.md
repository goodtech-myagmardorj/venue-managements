# venue-managements

pnpm workspace monorepo.

```
apps/
  merchant/  Next.js — merchant-ийн удирдлага (port 3000). Railway дээрх одоогийн service
  admin/     Next.js — дотоод admin (port 3001)
  sites/     Next.js — merchant-уудын олон нийтийн сайт (port 3002)
  api/       NestJS API (port 4000, одоогоор зөвхөн GET /health)
packages/
  ui/        shadcn component, theme (globals.css), hooks, cn  -> @venue/ui
  shell/     sidebar, header, nav, login/signup form, ComingSoon -> @venue/shell
tsconfig.base.json  бүх апп, package-ийн нийтлэг TS тохиргоо
```

## Ажиллуулах

```bash
pnpm install          # root дээр нэг л удаа
pnpm dev              # бүх апп зэрэг
pnpm dev:merchant     # http://localhost:3000
pnpm dev:admin        # http://localhost:3001
pnpm dev:sites        # http://localhost:3002
pnpm dev:api          # http://localhost:4000/health
pnpm build | lint | typecheck
```

Нэг апп руу package нэмэх: `pnpm --filter @venue/merchant add <package>`

shadcn component нэмэх (бүх апп-д хуваалцагдана):
`cd packages/ui && pnpm dlx shadcn@latest add <component>`

## Railway

Service бүр repo-ийн root-оос build хийнэ (Root Directory хоосон).
Service бүрийн "Config file path": `/apps/<app>/railway.json`.
