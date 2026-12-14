"use client"

import { Suspense, useEffect, useRef, useState } from "react"
import { usePathname, useSearchParams } from "next/navigation"

// Хуудас солигдох үед дээд талд гарах нимгэн progress bar.
// next-nprogress-bar сангийн оронд өөрсдөө бичсэн хувилбар.
//
// Next.js App Router-т "route change" event байхгүй. Тиймээс:
// - Эхлэх: <a>/<Link> дээр дарах, browser-ийн back/forward (popstate),
//   эсвэл кодоос router.push/replace (next/navigation-ийн ердийн useRouter).
// - Дуусах: pathname эсвэл search params өөрчлөгдөх, эсвэл Next
//   history.pushState дуудах (шинэ хуудас commit болсон).

const listeners = new Set<() => void>()

// Код дотроос гараар эхлүүлэх
export function startNavigationProgress() {
  listeners.forEach((listener) => listener())
}

function isSamePage(href: string) {
  const url = new URL(href, window.location.href)
  return (
    url.origin === window.location.origin &&
    url.pathname === window.location.pathname &&
    url.search === window.location.search
  )
}

// next/navigation-ийн useRouter() нь нэг дундын router объектоос push/replace-ийг
// анх render хийх үед хуулж авдаг. Тэр объект window.next.router дээр байдаг.
// Тиймээс client component-ууд render хийгдэхээс өмнө (энэ модуль ачаалагдах үед)
// push/replace-ийг ороож өгвөл ердийн router.push дээр ч bar гарна.
// Анхаар: window.next.router нь Next-ийн дотоод объект. Next шинэчлэхэд шалгах.
type RouterMethod = (href: string, options?: object) => void
type PatchableRouter = {
  push: RouterMethod
  replace: RouterMethod
  __navigationProgress?: boolean
}

function patchNextRouter() {
  const router = (window as unknown as { next?: { router?: PatchableRouter } })
    .next?.router
  if (!router || router.__navigationProgress) return
  const { push, replace } = router
  router.push = (href, options) => {
    if (!isSamePage(href)) startNavigationProgress()
    push(href, options)
  }
  router.replace = (href, options) => {
    if (!isSamePage(href)) startNavigationProgress()
    replace(href, options)
  }
  router.__navigationProgress = true
}

if (typeof window !== "undefined") patchNextRouter()

const SHOW_DELAY = 120 // ms. Үүнээс хурдан ачаалагдвал bar огт харагдахгүй
const TRICKLE_INTERVAL = 300
const MAX_WAIT = 15000 // ямар нэг шалтгаар дуусахгүй бол хаана

function ProgressBar() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [value, setValue] = useState(0)
  const [visible, setVisible] = useState(false)

  const api = useRef({ start: () => {}, done: () => {} })
  // Сүүлд харагдсан хуудасны URL (back/forward-ийг #hash-аас ялгахад)
  const lastUrl = useRef("")

  useEffect(() => {
    let running = false
    let shown = false
    const timers: ReturnType<typeof setTimeout>[] = []
    let trickle: ReturnType<typeof setInterval> | undefined

    function clear() {
      timers.splice(0).forEach(clearTimeout)
      clearInterval(trickle)
    }

    function start() {
      if (running) return
      running = true
      clear()
      timers.push(
        setTimeout(() => {
          shown = true
          setVisible(true)
          setValue(0.1)
          // 90% хүртэл аажмаар ойртоно, бүрэн дүүргэхгүй
          trickle = setInterval(() => {
            setValue((v) => v + (0.9 - v) * 0.12)
          }, TRICKLE_INTERVAL)
        }, SHOW_DELAY),
        setTimeout(done, MAX_WAIT)
      )
    }

    function done() {
      if (!running) return
      running = false
      clear()
      if (!shown) return
      shown = false
      setValue(1)
      timers.push(
        setTimeout(() => setVisible(false), 200),
        setTimeout(() => setValue(0), 400)
      )
    }

    api.current = { start, done }
    listeners.add(start)

    function onClick(event: MouseEvent) {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }
      const anchor = (event.target as Element | null)?.closest?.("a")
      if (!(anchor instanceof HTMLAnchorElement)) return
      if (anchor.target && anchor.target !== "_self") return
      if (anchor.hasAttribute("download")) return
      const url = new URL(anchor.href, window.location.href)
      if (url.origin !== window.location.origin) return
      if (isSamePage(anchor.href)) return // ижил хуудас эсвэл зөвхөн #hash
      start()
    }

    function onPopState() {
      const url = window.location.pathname + window.location.search
      if (url !== lastUrl.current) start()
    }

    // Next шинэ хуудсаа commit хийхдээ pushState дууддаг.
    // Ижил URL руу redirect хийх үед pathname өөрчлөгдөхгүй тул үүгээр барина.
    const { pushState } = window.history
    // Next үүнийг useInsertionEffect дотор дууддаг. Тэнд state өөрчилж
    // болохгүй тул done()-г дараагийн tick рүү хойшлуулна.
    window.history.pushState = function (...args) {
      setTimeout(done)
      return pushState.apply(this, args)
    }

    // capture: Link өөрийн onClick-ээр preventDefault хийхээс өмнө барина
    document.addEventListener("click", onClick, true)
    window.addEventListener("popstate", onPopState)

    return () => {
      clear()
      listeners.delete(start)
      document.removeEventListener("click", onClick, true)
      window.removeEventListener("popstate", onPopState)
      window.history.pushState = pushState
    }
  }, [])

  // URL өөрчлөгдсөн = шинэ хуудас гарсан
  useEffect(() => {
    lastUrl.current = window.location.pathname + window.location.search
    api.current.done()
  }, [pathname, searchParams])

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-100 h-0.5"
    >
      <div
        className="h-full origin-left bg-primary shadow-[0_0_10px_var(--color-primary)] transition-[transform,opacity] duration-200 ease-out motion-reduce:transition-none"
        style={{ transform: `scaleX(${value})`, opacity: visible ? 1 : 0 }}
      />
    </div>
  )
}

export function NavigationProgress() {
  // useSearchParams нь static хуудсанд Suspense шаарддаг
  return (
    <Suspense fallback={null}>
      <ProgressBar />
    </Suspense>
  )
}
