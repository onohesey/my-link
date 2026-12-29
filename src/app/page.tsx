export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-6 py-16 dark:bg-zinc-950">
      <div className="flex w-full max-w-md flex-col items-center gap-5 rounded-3xl border border-zinc-200/80 bg-white px-8 py-12 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div
          aria-hidden="true"
          className="flex h-20 w-20 items-center justify-center rounded-full bg-zinc-900 text-2xl font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          이
        </div>
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            이현서
          </h1>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            문제를 코드로 해결하고, 사용자에게 닿는 서비스를 만드는 개발자입니다.
          </p>
        </div>
      </div>
    </main>
  );
}
