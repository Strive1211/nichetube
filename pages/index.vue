<script setup>
const route=useRoute()
function connect(){window.location.assign('/api/auth/signin')}

</script>

<template>
    <main class="flex min-h-screen flex-col overflow-hidden bg-slate-950 text-white">

      <!-- Navigation -->
      <header class="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5 md:px-10">

        <Logo />

        <NuxtLink
          to="/demo"
          class="border border-slate-700 px-4 py-2 text-sm font-medium transition hover:border-amber-400 hover:text-amber-400"
        >
          Explore demo
        </NuxtLink>

      </header>

      <!-- Hero -->
      <section class="mx-auto grid w-full max-w-7xl flex-1 items-center gap-6 px-6 py-8 md:px-10 lg:grid-cols-2">

        <!-- Left: text and buttons -->
        <div class="relative z-10">

          <div class="mb-6 flex items-center gap-3">
            <div class="h-1 w-6 bg-amber-400" />

            <p class="font-mono text-xs font-bold uppercase tracking-[0.3em] text-amber-400">
              The Niche Ascent
            </p>
          </div>

          <h1 class="text-5xl font-black leading-[1.1] tracking-tight sm:text-6xl xl:text-7xl">
            How <span class="text-amber-400">peak</span>
            <br />
            is your feed?
          </h1>

          <p class="mt-6 max-w-lg text-lg leading-relaxed text-slate-300">
            The deeper your niche, the higher your peak.
          </p>

          <p class="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
            Explore your YouTube subscriptions and discover
            the NicheTube climbing experience.
          </p>

          <p v-if="route.query.authError" role="alert" class="mt-4 text-red-400">Sign-in failed or was cancelled. Please try again.</p>
          <div class="mt-8 flex flex-wrap gap-4">

            <button
              @click="connect"
              class="border-b-4 border-amber-700 bg-amber-400 px-7 py-4 font-bold text-slate-950 transition hover:bg-amber-300"
            >
              Connect YouTube
            </button>

            <NuxtLink
              to="/demo"
              class="border border-slate-600 px-7 py-4 font-semibold text-white transition hover:border-amber-400 hover:text-amber-400"
            >
              Explore demo
            </NuxtLink>

          </div>

        </div>

        <!-- Right: pixel-art mountain -->
        <div class="relative mx-auto w-full max-w-[560px]">

          <PixelLandscape />

          <div class="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950 to-transparent" />

        </div>

      </section>

      <!-- Footer -->
      <footer class="px-6 py-4 text-center text-xs text-slate-500">
        NicheTube | Independent project. Not affiliated with YouTube.
      </footer>

    </main>
</template>
