<template>
  <div class="min-h-screen flex flex-col bg-white text-ink-900 overflow-x-clip">
    <ScrollProgress />
    <SiteHeader />
    <main class="flex-1">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
