<template>
  <section class="relative flex min-h-screen flex-col items-center justify-center gap-6 px-6">
    <div
      class="glow top-1/4 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2"
      aria-hidden="true"
    ></div>
    <p
      class="relative font-display text-[clamp(7rem,28vw,20rem)] leading-none font-bold tracking-tighter text-primary-soft"
    >
      404
    </p>
    <h1 class="relative font-display text-2xl font-semibold tracking-tight">
      Cette page n’existe pas
    </h1>
    <RouterLink to="/" class="link-underline relative text-lg text-muted hover:text-fg">
      Retour à l’accueil
    </RouterLink>
  </section>
</template>
