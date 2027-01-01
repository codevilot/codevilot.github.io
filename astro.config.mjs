import {defineConfig} from 'astro/config'
import {renderResume} from './scripts/render-resume.mjs'

export default defineConfig({
  site:'https://codevilot.github.io',
  trailingSlash:'always',
  integrations:[{
    name:'resume-pdf',
    hooks:{
      'astro:config:setup'({command,injectRoute}){
        if(command==='dev')injectRoute({pattern:'/ko/resume/resume.pdf',entrypoint:'./src/resume/pdf.ts'})
      },
      'astro:build:done':({dir})=>renderResume(dir),
    }
  }],
  devToolbar:{enabled:false},
})
