import {fileURLToPath} from 'node:url'
import {writeFile,readFile} from 'node:fs/promises'
import {chromium} from 'playwright-core'

// Print the same page in development and in the static Pages build.
export async function printResume(origin,dir){
  const browser=await chromium.launch({channel:'chrome'})
  try{
    const page=await browser.newPage()
    await page.route('**/*',async route=>{
      const url=new URL(route.request().url())
      if(url.origin!==origin)return route.abort()
      if(!dir)return route.continue()
      const file=url.pathname.endsWith('/')?url.pathname+'index.html':url.pathname
      const asset=new URL(file.slice(1),dir)
      if(!asset.href.startsWith(dir.href))return route.abort()
      await route.fulfill({path:fileURLToPath(asset)})
    })
    await page.emulateMedia({media:'print'})
    const response=await page.goto(origin+'/ko/resume/')
    if(!response?.ok())throw new Error('Cannot load the resume')
    await page.waitForSelector('.resume article')
    const font=await readFile(new URL('../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2',import.meta.url))
    await page.addStyleTag({content:`
      @font-face{font-family:ResumePrint;src:url(data:font/woff2;base64,${font.toString('base64')}) format('woff2');font-weight:45 920}
      .resume{font-family:ResumePrint,sans-serif}
    `})
    await page.evaluate(async()=>{
      await document.fonts.load('14px ResumePrint')
      await document.fonts.ready
    })
    return await page.pdf({preferCSSPageSize:true,printBackground:true})
  }finally{
    await browser.close()
  }
}

export async function renderResume(dir){
  const pdf=await printResume('http://localhost',dir)
  await writeFile(new URL('ko/resume/resume.pdf',dir),pdf)
}
