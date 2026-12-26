import {defineConfig} from 'astro/config'
export default defineConfig({
  site:'https://codevilot.github.io',
  base:process.env.SITE_BASE || '/',
  trailingSlash:'always',
  devToolbar:{enabled:false},
})
