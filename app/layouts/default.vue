<template>
  <div class="app-shell">
    <header class="site-header">
      <div class="site-header-inner">
        <div>
          <div class="brand-mark">Nuxt Apollo Tags Sandbox</div>
          <NuxtLink to="/" class="brand-name">hourly</NuxtLink>
        </div>

        <nav class="site-nav">
          <NuxtLink to="/" class="nav-link">Главная</NuxtLink>
          <NuxtLink to="/tags" class="nav-link">Теги</NuxtLink>
          <NuxtLink to="/useful-info" class="nav-link">Полезная информация</NuxtLink>
          <NuxtLink to="/about" class="nav-link">About</NuxtLink>
        </nav>
      </div>
    </header>

    <main class="page-wrap">
      <slot />
    </main>
  </div>
</template>
