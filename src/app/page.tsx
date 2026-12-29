import PollWidget from "@/components/PollWidget";

const LEFT_TABS = [
  { label: "LINKS", href: "#links" },
  { label: "PROJECTS", href: "#projects" },
  { label: "POLL", href: "#poll" },
  { label: "STACK", href: "#stack" },
];

const NAV_ITEMS = [
  { label: "PROFILE", href: "#top" },
  { label: "LINKS", href: "#links" },
  { label: "PROJECTS", href: "#projects" },
  { label: "STACK", href: "#stack" },
  { label: "INFO", href: "#info" },
];

const SUBNAV_ITEMS = [
  { label: "Web Service", href: "#projects" },
  { label: "South Korea", href: "#info" },
  { label: "Next.js 16", href: "#stack" },
  { label: "TypeScript", href: "#stack" },
  { label: "Tailwind v4", href: "#stack" },
  { label: "Open Source", href: "https://github.com/onohesey/my-link", external: true },
];

const OFFICIAL_LINKS = [
  {
    code: "GH",
    title: "GitHub Profile — github.com/onohesey",
    sub: "오픈소스 저장소 및 개발 활동 모음",
    href: "https://github.com/onohesey",
    external: true,
    badgeBg: "bg-[#206479]",
  },
  {
    code: "SRC",
    title: "my-link Repository — 소스 코드 열람",
    sub: "Next.js + Tailwind CSS로 구현된 현재 페이지 저장소",
    href: "https://github.com/onohesey/my-link",
    external: true,
    badgeBg: "bg-[#3d4f97]",
  },
  {
    code: "PRJ",
    title: "Featured Modules — 프로젝트 및 핵심 역량",
    sub: "반응형 웹, TypeScript, UI 아키텍처 모듈 보기",
    href: "#projects",
    external: false,
    badgeBg: "bg-[#a7282b]",
  },
  {
    code: "STK",
    title: "Tech Stack & Info — 사용 중인 기술 스택",
    sub: "프론트엔드부터 버전 관리 도구까지 한눈에 보기",
    href: "#stack",
    external: false,
    badgeBg: "bg-[#21242e]",
  },
];

const FEATURED_TILES = [
  {
    wordmark: "MYLINK",
    caption: "mylink.dev",
    bgClass: "tile-teal",
    rating: "V1",
    href: "https://github.com/onohesey/my-link",
  },
  {
    wordmark: "WEB UI",
    caption: "next.js + react",
    bgClass: "tile-red",
    rating: "FE",
    href: "#stack",
  },
  {
    wordmark: "TS/JS",
    caption: "type-safe code",
    bgClass: "tile-indigo",
    rating: "TS",
    href: "#stack",
  },
  {
    wordmark: "BUILD",
    caption: "github/onohesey",
    bgClass: "tile-carbon",
    rating: "GH",
    href: "https://github.com/onohesey",
  },
];

const RAIL_ACTIONS = [
  { label: "GITHUB", icon: "◆", href: "https://github.com/onohesey", external: true },
  { label: "SOURCE CODE", icon: "■", href: "https://github.com/onohesey/my-link", external: true },
  { label: "PROJECTS", icon: "▲", href: "#projects", external: false },
  { label: "STACK INFO", icon: "●", href: "#stack", external: false },
];

const STACK_LIST = [
  { name: "Next.js", category: "Framework" },
  { name: "React", category: "UI Library" },
  { name: "TypeScript", category: "Language" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Git / GitHub", category: "Workflow" },
];

export default function Home() {
  return (
    <div id="top" className="min-h-screen px-2 py-4 sm:px-4 sm:py-6">
      <div className="mx-auto flex w-full max-w-[830px] flex-col">
        {/* Masthead row (floating above the chrome chassis) */}
        <header className="mb-2 flex flex-wrap items-end justify-between gap-3 px-1">
          <div className="flex items-end gap-2">
            {/* Compact geometric mascot badge */}
            <div
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border-2 border-[#21242e] bg-[#e60012] text-lg font-black text-white shadow-[2px_2px_0_#21242e]"
            >
              이
            </div>
            {/* Mascot speech bubble */}
            <div className="relative rounded-[10px] border border-[#21242e] bg-white px-3 py-1.5 text-[#21242e]">
              <span
                aria-hidden="true"
                className="absolute -left-[6px] bottom-2 h-2.5 w-2.5 rotate-45 border-b border-l border-[#21242e] bg-white"
              />
              <p className="font-pixel-ui text-[10px] font-bold leading-[1.2] text-[#3d4f97]">
                WELCOME TO MYLINK!
              </p>
              <p className="text-[11px] font-bold leading-[1.2] text-[#21242e]">
                이현서의 개발자 프로필입니다.
              </p>
            </div>
          </div>

          {/* Masthead Search Module (classic form jump) */}
          <form
            action="https://github.com/onohesey"
            method="get"
            target="_blank"
            className="flex w-full items-center gap-1 sm:w-auto"
          >
            <input
              type="text"
              name="q"
              aria-label="Search GitHub"
              placeholder="Search repositories..."
              className="h-[24px] min-w-0 flex-1 rounded-[2px] border border-[#3d4f97] bg-white px-2 text-[11px] text-[#21242e] placeholder:text-[#60619c] sm:w-[160px]"
            />
            <span className="hidden h-[24px] items-center rounded-[2px] border border-[#21242e] bg-white px-2 text-[11px] text-[#21242e] sm:inline-flex">
              All ▾
            </span>
            <button
              type="submit"
              className="chip-amber h-[24px] shrink-0 cursor-pointer rounded-[2px] px-2.5 text-[11px] font-bold tracking-[0.5px] uppercase"
            >
              GO
            </button>
          </form>
        </header>

        {/* Main Chrome Assembly: Left Rotated Tab Strip + Chamfered Machine Body */}
        <div className="flex items-start">
          {/* Desktop Left Vertical Rail */}
          <aside
            aria-label="Quick section tabs"
            className="hidden shrink-0 flex-col gap-1 pt-24 md:flex"
          >
            {LEFT_TABS.map((tab) => (
              <a
                key={tab.label}
                href={tab.href}
                className="slab-carbon flex items-center justify-center border-y border-l border-[#3d4f97] px-1.5 py-3 text-[#9fbee7] transition-colors hover:text-[#ecab37]"
              >
                <span className="vertical-tab-text font-pixel-ui text-[10px] font-bold tracking-[0.5px] uppercase">
                  {tab.label}
                </span>
              </a>
            ))}
          </aside>

          {/* Outer Chamfered Hardware Chassis (2-layer frame for unbroken 45° border) */}
          <div className="chamfer-chassis min-w-0 flex-1 bg-gradient-to-br from-[#b9c9ef] via-[#3d4f97] to-[#2c3a73] p-[2px]">
            <div className="chamfer-chassis-inner bg-[#7a8aba] overflow-hidden">
            {/* Primary Carbon Nav Bar */}
            <nav
              aria-label="Primary navigation"
              className="slab-carbon flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#3d4f97] px-3 py-2"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                {/* Racetrack Logo Pill */}
                <a
                  href="#top"
                  className="inline-flex shrink-0 items-center rounded-full border-2 border-[#e60012] bg-white px-3 py-0.5 text-[12px] font-black tracking-[0.6px] text-[#e60012] uppercase"
                >
                  MYLINK
                </a>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {NAV_ITEMS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="text-[12px] font-bold tracking-[0.5px] text-[#e48600] uppercase transition-colors hover:text-[#fbe09c] sm:text-[13px]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Amber Utility Chips */}
              <div className="flex items-center gap-1.5">
                <a
                  href="https://github.com/onohesey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chip-amber inline-flex min-h-[24px] items-center rounded-[2px] px-2 text-[10px] font-bold tracking-[0.5px] uppercase"
                >
                  GITHUB
                </a>
                <a
                  href="https://github.com/onohesey/my-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chip-amber inline-flex min-h-[24px] items-center rounded-[2px] px-2 text-[10px] font-bold tracking-[0.5px] uppercase"
                >
                  REPO
                </a>
              </div>
            </nav>

            {/* Secondary Pale-Sky Subnav Strip */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 border-b-2 border-[#3d4f97] bg-[#9fbee7] px-3 py-1">
              {SUBNAV_ITEMS.map((item, idx) => (
                <div key={item.label} className="flex items-center gap-2.5">
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="text-[10px] font-bold tracking-[0.4px] text-[#21242e] uppercase hover:text-[#3d4f97] sm:text-[11px]"
                  >
                    {item.label}
                  </a>
                  {idx < SUBNAV_ITEMS.length - 1 && (
                    <span aria-hidden="true" className="text-[10px] text-[#3d4f97]">
                      |
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Horizontal Quick-Tab Strip */}
            <div className="flex gap-1 overflow-x-auto border-b border-[#3d4f97] bg-[#60619c] px-2 py-1.5 md:hidden">
              {LEFT_TABS.map((tab) => (
                <a
                  key={tab.label}
                  href={tab.href}
                  className="slab-carbon shrink-0 px-2.5 py-1 font-pixel-ui text-[10px] font-bold text-[#9fbee7] uppercase"
                >
                  {tab.label}
                </a>
              ))}
            </div>

            {/* Body Content */}
            <main className="p-2.5 sm:p-3">
              {/* Full-Width Hero Field (2-layer chamfer frame for crisp 45° corners) */}
              <section className="chamfer-hero mb-3 bg-gradient-to-br from-[#3d4f97] via-[#566ac0] to-[#c9d8f8] p-[2px]">
                <div className="chamfer-hero-inner hero-lavender relative overflow-hidden p-4 sm:p-6">
                  <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div className="space-y-2.5">
                      <div className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#21242e] bg-[#ecab37] px-2 py-0.5 text-[10px] font-bold tracking-[0.5px] text-[#21242e] uppercase">
                        <span>PLAY IT ON</span>
                        <span className="rounded-[2px] bg-[#f68d1f] px-1 text-white">
                          WEB
                        </span>
                      </div>

                      <h1 className="wordmark-outline pr-2 text-[36px] leading-[1.15] sm:text-[46px]">
                        이현서
                      </h1>
                      <p className="font-pixel-ui text-[11px] font-bold tracking-[0.5px] text-[#3d4f97] uppercase">
                        DEVELOPER // MYLINK.DEV
                      </p>
                      <p className="max-w-[460px] text-[13px] font-bold leading-[1.45] text-[#21242e] sm:text-[15px]">
                        문제를 코드로 해결하고, 사용자에게 닿는 서비스를 만드는
                        개발자입니다.
                      </p>
                    </div>

                    <a
                      href="#links"
                      className="inline-flex shrink-0 items-center gap-2 self-start rounded-[2px] border border-[#21242e] bg-white/95 px-3 py-1.5 text-[11px] font-bold tracking-[0.5px] text-[#21242e] uppercase hover:bg-white sm:self-end"
                    >
                      <span>EXPLORE LINKS</span>
                      <span
                        aria-hidden="true"
                        className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-full border border-[#a65005] bg-[#f68d1f] text-[11px] font-black text-white"
                      >
                        ▶
                      </span>
                    </a>
                  </div>
                </div>
              </section>

              {/* Two-Column Split: 2/3 Content Column + 1/3 Right Action Rail */}
              <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_228px]">
                {/* Left 2/3 Content Column */}
                <div className="flex min-w-0 flex-col gap-3">
                  {/* Official Links (styled as Official News list module) */}
                  <section id="links" className="plate overflow-hidden rounded-[4px]">
                    <div className="plate flex items-center justify-between gap-2 px-3 py-1.5">
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="inline-grid grid-cols-2 gap-[1px]"
                        >
                          <span className="h-1.5 w-1.5 bg-[#21242e]" />
                          <span className="h-1.5 w-1.5 bg-[#f68d1f]" />
                          <span className="h-1.5 w-1.5 bg-[#3d4f97]" />
                          <span className="h-1.5 w-1.5 bg-[#21242e]" />
                        </span>
                        <h2 className="text-[11px] font-bold tracking-[0.5px] text-[#21242e] uppercase">
                          OFFICIAL LINKS
                        </h2>
                      </div>
                      <span className="font-pixel-ui text-[10px] text-[#3d4f97]">
                        04 ITEMS
                      </span>
                    </div>

                    <div className="flex flex-col gap-1.5 bg-[#c0d5e6] p-2">
                      {OFFICIAL_LINKS.map((link) => (
                        <a
                          key={link.title}
                          href={link.href}
                          target={link.external ? "_blank" : undefined}
                          rel={link.external ? "noopener noreferrer" : undefined}
                          className="group flex items-center justify-between gap-2.5 rounded-[4px] border border-[#9fbee7] bg-[#dedede] px-2.5 py-2 transition-colors hover:bg-white"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span
                              className={`inline-flex h-7 min-w-[38px] shrink-0 items-center justify-center rounded-[2px] border border-[#21242e] px-1 font-pixel-ui text-[9px] font-bold text-white ${link.badgeBg}`}
                            >
                              {link.code}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-[12px] font-bold leading-[1.35] text-[#3d4f97] group-hover:underline">
                                {link.title}
                              </p>
                              <p className="truncate text-[11px] leading-[1.3] text-[#21242e]">
                                {link.sub}
                              </p>
                            </div>
                          </div>

                          <span
                            aria-hidden="true"
                            className="chip-signal inline-flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-[2px] text-[10px] font-black"
                          >
                            {link.external ? "▸" : "▾"}
                          </span>
                        </a>
                      ))}
                    </div>
                  </section>

                  {/* Featured Modules (2x2 Featured Sites tile grid) */}
                  <section id="projects" className="plate overflow-hidden rounded-[4px]">
                    <div className="plate flex items-center justify-between gap-2 px-3 py-1.5">
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="inline-block h-2.5 w-2.5 bg-[#ecab37] border border-[#21242e]"
                        />
                        <h2 className="text-[11px] font-bold tracking-[0.5px] text-[#21242e] uppercase">
                          FEATURED MODULES
                        </h2>
                      </div>
                      <span className="font-pixel-ui text-[10px] text-[#3d4f97]">
                        2×2 GRID
                      </span>
                    </div>

                    <div className="bg-[#dedede] p-2">
                      <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-2">
                        {FEATURED_TILES.map((tile) => (
                          <a
                            key={tile.wordmark}
                            href={tile.href}
                            target={tile.href.startsWith("http") ? "_blank" : undefined}
                            rel={tile.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="group rounded-[4px] border border-[#21242e] bg-[#21242e] p-1"
                          >
                            <div
                              className={`relative flex h-[74px] items-center justify-center rounded-[2px] border border-[#3d4f97] px-2 ${tile.bgClass}`}
                            >
                              <span className="wordmark-outline-sm text-[20px] leading-none">
                                {tile.wordmark}
                              </span>
                              <span className="absolute right-1.5 bottom-1.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-[2px] border border-[#21242e] bg-white px-1 text-[9px] font-bold text-[#21242e]">
                                {tile.rating}
                              </span>
                            </div>
                            <p className="mt-1 truncate text-center font-pixel-ui text-[10px] text-[#9fbee7] group-hover:text-[#ecab37]">
                              {tile.caption}
                            </p>
                          </a>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* Stack & Tools Data Table */}
                  <section id="stack" className="plate overflow-hidden rounded-[4px]">
                    <div className="plate flex items-center gap-2 px-3 py-1.5">
                      <span
                        aria-hidden="true"
                        className="inline-block h-2.5 w-2.5 bg-[#206479] border border-[#21242e]"
                      />
                      <h2 className="text-[11px] font-bold tracking-[0.5px] text-[#21242e] uppercase">
                        STACK &amp; TOOLS
                      </h2>
                    </div>

                    <div className="bg-white p-2">
                      <div className="grid grid-cols-[1fr_auto] border-b border-[#3d4f97] bg-[#8ba1d4] px-2 py-1 text-[10px] font-bold tracking-[0.5px] text-[#21242e] uppercase">
                        <span>Technology</span>
                        <span>Category</span>
                      </div>
                      {STACK_LIST.map((item, idx) => (
                        <div
                          key={item.name}
                          className={`grid grid-cols-[1fr_auto] items-center px-2 py-1.5 text-[12px] ${
                            idx % 2 === 0 ? "bg-[#dedede]" : "bg-[#f3f3f3]"
                          } ${idx < STACK_LIST.length - 1 ? "border-b border-[#c0d5e6]" : ""}`}
                        >
                          <span className="font-bold text-[#3d4f97]">
                            {item.name}
                          </span>
                          <span className="rounded-[2px] border border-[#3d4f97] bg-white px-1.5 py-0.5 font-pixel-ui text-[9px] text-[#21242e] uppercase">
                            {item.category}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Interactive Player's Poll */}
                  <PollWidget />
                </div>

                {/* Right 1/3 Action Rail */}
                <aside className="flex flex-col gap-3">
                  {/* Carbon Action Buttons */}
                  <div className="flex flex-col gap-1.5">
                    {RAIL_ACTIONS.map((btn) => (
                      <a
                        key={btn.label}
                        href={btn.href}
                        target={btn.external ? "_blank" : undefined}
                        rel={btn.external ? "noopener noreferrer" : undefined}
                        className="cmd-btn flex min-h-[34px] items-center justify-between px-3 py-1.5 text-[11px] font-bold tracking-[0.5px] uppercase"
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-[10px] text-[#f68d1f]">
                            {btn.icon}
                          </span>
                          <span>{btn.label}</span>
                        </span>
                        <span className="text-[10px] text-[#9fbee7]">▸</span>
                      </a>
                    ))}
                  </div>

                  {/* Amber-Tabbed Info Box */}
                  <section
                    id="info"
                    className="overflow-hidden rounded-[4px] border border-[#3d4f97] bg-white"
                  >
                    <div className="border-b border-[#9e6b12] bg-[#ecab37] px-2.5 py-1">
                      <h2 className="text-[11px] font-bold tracking-[0.4px] text-[#21242e] uppercase">
                        WHAT IS — MYLINK?
                      </h2>
                    </div>
                    <div className="space-y-2 p-2.5 text-[12px] leading-[1.45] text-[#21242e]">
                      <p>
                        이현서의 주요 링크와 프로젝트, 기술 스택을 콘솔 하드웨어
                        인터페이스 감성으로 정리한 개인 프로필 허브입니다.
                      </p>
                      <div className="dotted-rule" />
                      <dl className="grid grid-cols-[auto_1fr] gap-x-2 gap-y-1 text-[11px]">
                        <dt className="font-bold text-[#3d4f97] uppercase">
                          Focus
                        </dt>
                        <dd>Web Service</dd>
                        <dt className="font-bold text-[#3d4f97] uppercase">
                          Base
                        </dt>
                        <dd>South Korea</dd>
                        <dt className="font-bold text-[#3d4f97] uppercase">
                          Status
                        </dt>
                        <dd className="font-bold text-[#206479]">Open</dd>
                      </dl>
                    </div>
                  </section>

                  {/* Lavender Side Promo Card */}
                  <section className="plate-inset rounded-[4px] bg-[#acace7] p-3 text-center">
                    <p className="font-pixel-ui text-[9px] font-bold text-[#3d4f97] uppercase">
                      POWERED BY
                    </p>
                    <p className="wordmark-outline-sm mt-1 text-[22px] leading-[1.05]">
                      NEXT.JS
                    </p>
                    <p className="mt-1 text-[11px] font-bold text-[#21242e]">
                      App Router + Tailwind CSS v4
                    </p>
                    <a
                      href="https://github.com/onohesey/my-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="chip-signal mt-2.5 inline-flex min-h-[26px] items-center gap-1.5 rounded-[2px] px-3 py-1 text-[10px] font-bold tracking-[0.5px] uppercase"
                    >
                      <span>VIEW SOURCE</span>
                      <span aria-hidden="true">▸</span>
                    </a>
                  </section>
                </aside>
              </div>
            </main>

            {/* Chamfered Carbon Footer */}
            <footer className="slab-carbon chamfer-footer mt-2 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#3d4f97] px-4 py-3 text-[#9fbee7]">
              <div className="space-y-0.5">
                <p className="font-pixel-ui text-[10px] leading-[1.3]">
                  © 2026 이현서 · MYLINK.DEV
                </p>
                <p className="text-[10px] text-[#9fbee7]/80">
                  Built with Next.js &amp; Tailwind CSS — Retro Console Edition
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/onohesey/my-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-bold text-[#e48600] uppercase hover:underline"
                >
                  Source
                </a>
                <span className="rounded-[2px] border border-[#21242e] bg-[#ecab37] px-2 py-1 text-center font-pixel-ui text-[9px] font-bold leading-none text-[#21242e] uppercase">
                  DEV
                  <br />
                  CERTIFIED
                </span>
              </div>
            </footer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
