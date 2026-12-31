<script setup lang="ts">
withDefaults(
  defineProps<{
    side?: 'left' | 'right'
    tone?: 'forest' | 'lime' | 'soft'
    variant?: 'fern' | 'branch'
  }>(),
  {
    side: 'left',
    tone: 'soft',
    variant: 'branch',
  },
)
</script>

<template>
  <svg
    class="pointer-events-none select-none animate-gentle-sway"
    :class="side === 'right' ? 'scale-x-[-1]' : ''"
    viewBox="0 0 220 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <g
      v-if="variant === 'branch'"
      :fill="tone === 'lime' ? '#b8e858' : tone === 'forest' ? '#054f37' : '#0d7a55'"
      :fill-opacity="tone === 'lime' ? 0.24 : tone === 'forest' ? 0.14 : 0.12"
      :stroke="tone === 'lime' ? '#ccf082' : tone === 'forest' ? '#054f37' : '#0d7a55'"
      :stroke-opacity="tone === 'lime' ? 0.36 : 0.2"
      stroke-width="1.5"
      stroke-linecap="round"
    >
      <!-- Main curved stem -->
      <path d="M18 250C40 190 78 118 158 26" fill="none" />
      <!-- Paired botanical leaves -->
      <path d="M48 192C16 178 12 146 38 140C54 152 56 174 48 192Z" />
      <path d="M58 186C78 206 112 198 116 172C94 162 72 170 58 186Z" />
      <path d="M74 148C42 132 40 98 68 92C82 108 82 130 74 148Z" />
      <path d="M84 140C106 160 142 152 148 126C124 116 98 124 84 140Z" />
      <path d="M104 102C76 86 78 54 106 50C118 66 116 88 104 102Z" />
      <path d="M116 94C138 112 170 102 174 78C152 68 130 78 116 94Z" />
      <path d="M138 58C118 42 124 16 148 14C158 28 152 46 138 58Z" />
      <path d="M158 26C166 12 186 10 196 22C184 36 168 38 158 26Z" />
      <!-- Tiny berries / buds -->
      <circle cx="96" cy="176" r="3" />
      <circle cx="132" cy="128" r="2.8" />
      <circle cx="164" cy="76" r="2.5" />
    </g>

    <g
      v-else
      :fill="tone === 'lime' ? '#b8e858' : tone === 'forest' ? '#054f37' : '#0d7a55'"
      :fill-opacity="tone === 'lime' ? 0.2 : 0.12"
      :stroke="tone === 'lime' ? '#b8e858' : '#0d7a55'"
      :stroke-opacity="tone === 'lime' ? 0.35 : 0.2"
      stroke-width="1.35"
      stroke-linecap="round"
    >
      <!-- Graceful fern frond -->
      <path d="M22 252C44 198 92 108 182 20" fill="none" />
      <path d="M40 218C18 202 22 186 44 188C52 198 48 212 40 218Z" />
      <path d="M46 212C70 222 86 212 80 196C66 194 54 202 46 212Z" />
      <path d="M62 184C36 168 42 150 66 154C74 166 70 178 62 184Z" />
      <path d="M68 178C96 188 114 176 106 160C90 158 76 166 68 178Z" />
      <path d="M88 146C62 132 68 114 92 118C100 128 96 140 88 146Z" />
      <path d="M96 140C124 148 142 136 132 120C118 120 104 128 96 140Z" />
      <path d="M116 108C92 94 98 78 120 82C128 92 124 102 116 108Z" />
      <path d="M124 102C150 110 166 96 156 84C142 84 130 92 124 102Z" />
      <path d="M144 72C126 60 132 46 150 50C156 58 152 66 144 72Z" />
      <path d="M154 66C174 72 186 60 178 50C166 50 158 58 154 66Z" />
      <path d="M174 36C166 24 174 14 188 18C190 28 182 36 174 36Z" />
    </g>
  </svg>
</template>
