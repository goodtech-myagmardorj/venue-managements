# packages/

Апп хооронд хуваалцах код.

- `ui` (`@venue/ui`) — shadcn component, theme, hooks, `cn`. Next-ээс хамааралгүй.
- `shell` (`@venue/shell`) — admin, merchant хоёрын хүрээ: sidebar, header, nav, auth (login, signup), ComingSoon.

Дараа нэмэгдэх:

- `api-client` — API-ийн OpenAPI-аас үүсгэсэн type-тай client
- `auth` — token/cookie унших, хамгаалагдсан хуудасны helper (auth хийх үед)

Шинэ package: `packages/<нэр>/package.json` дотор `"name": "@venue/<нэр>"`, ашиглах апп-д
`"@venue/<нэр>": "workspace:*"` нэмээд, Next апп бол `next.config.ts`-ийн `transpilePackages`-д нэмнэ.
