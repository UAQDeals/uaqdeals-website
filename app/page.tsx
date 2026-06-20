import Image from "next/image";

export default function OpeningSoonPage() {
  return (
    <main
      dir="ltr"
      className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[#FDFAFA] px-6 py-10 text-center"
    >
      {/* soft brand glow background */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, #F24732, #C72931 45%, transparent 75%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-48 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, #8E1B3A, transparent 70%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center">
        <Image
          src="/uaq_logo.png"
          alt="UAQ Deals"
          width={220}
          height={220}
          priority
          className="h-32 w-auto sm:h-36 md:h-40"
        />

        <h1 className="mt-8 bg-gradient-to-r from-[#8E1B3A] via-[#C72931] to-[#F24732] bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl md:text-6xl">
          Opening Soon
        </h1>

        <p
          dir="rtl"
          lang="ar"
          className="mt-3 text-xl font-bold text-[#8E1B3A] sm:text-2xl md:text-3xl"
        >
          قريباً
        </p>

        <p className="mt-8 max-w-xl text-base text-neutral-700 sm:text-lg">
          Umm Al Quwain&apos;s hyperlocal super-app. Launching soon.
        </p>
        <p
          dir="rtl"
          lang="ar"
          className="mt-2 max-w-xl text-base text-neutral-700 sm:text-lg"
        >
          التطبيق الفائق المحلي لإمارة أم القيوين. سيتم إطلاقه قريباً.
        </p>
      </div>

      <footer className="relative z-10 mt-16 text-xs text-neutral-500">
        © {new Date().getFullYear()} UAQ Deals
      </footer>
    </main>
  );
}
