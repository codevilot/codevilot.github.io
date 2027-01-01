import assert from 'node:assert/strict'

export async function checkPublishing(page,home){
  await checkEssay(page,home)
  const expected=[]
  for(const lang of ['en','ko']){
    const root=lang==='ko'?'ko/':''
    await page.goto(home+root)
    const url=await page.locator('link[type="application/rss+xml"]').getAttribute('href')
    assert.equal(url,'/'+root+'rss.xml')
    assert.equal(await page.locator('footer a[type="application/rss+xml"]').getAttribute('href'),url)
    const links=await page.locator('#articles .row').evaluateAll(rows=>rows.map(row=>row.pathname))
    const feed=await page.evaluate(async url=>{
      const response=await fetch(url)
      const xml=new DOMParser().parseFromString(await response.text(),'application/xml')
      return {
        language:xml.querySelector('channel > language')?.textContent,
        paths:[...xml.querySelectorAll('item > guid')].map(el=>new URL(el.textContent).pathname),
      }
    },url)
    assert.equal(feed.language,lang)
    assert.deepEqual(feed.paths,links)
    expected.push('/'+root,'/'+root+'tools/',...links)
  }
  const paths=await page.evaluate(async()=>{
    const text=await (await fetch('/sitemap.xml')).text()
    const xml=new DOMParser().parseFromString(text,'application/xml')
    return [...xml.querySelectorAll('loc')].map(el=>new URL(el.textContent).pathname)
  })
  assert.deepEqual(paths.sort(),expected.sort())
  await page.locator('nav .resume-link').click()
  await page.waitForURL(home+'ko/resume/')
  for(const width of [320,390,1280]){
    await page.setViewportSize({width,height:850})
    await page.evaluate(()=>document.fonts.ready)
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
  }
  for(const [format,magic] of [['pdf','%PDF-'],['docx','PK']]){
    const [download]=await Promise.all([
      page.waitForEvent('download',{timeout:30000}),
      page.locator('.resume-tools a[download$=".'+format+'"]').click(),
    ])
    assert.ok(download.suggestedFilename().endsWith('.'+format))
    const stream=await download.createReadStream()
    const chunks=[]
    for await(const chunk of stream)chunks.push(chunk)
    assert.equal(Buffer.concat(chunks).subarray(0,magic.length).toString(),magic)
  }
}

async function checkEssay(p,home){
  await p.goto(home)
  await p.selectOption('select','Research')
  await p.locator('.row:visible[href="/posts/372/"]').click()
  for(const lang of ['en','ko']){
   const path=(lang==='ko'?'ko/':'')+'posts/372/'
   await p.waitForURL(home+path)
   assert.equal(await p.locator('html').getAttribute('lang'),lang)
   assert.equal(await p.locator('link[rel=canonical]').getAttribute('href'),'https://codevilot.github.io/'+path)
   assert.equal(await p.locator('.translation').count(),0)
   assert.equal(await p.locator('figure').count(),2)
   for(const width of [320,390,1360]){
    await p.setViewportSize({width,height:850})
    await p.evaluate(()=>document.fonts.ready)
    for(const theme of ['light','dark']){
     if(await p.locator('html').getAttribute('data-theme')!==theme)await p.click('#theme')
     assert.equal(await p.locator('html').getAttribute('data-theme'),theme)
     assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
     assert.ok(await p.evaluate(()=>[...document.querySelectorAll('figure,figure div,article')].every(e=>e.scrollWidth<=e.clientWidth)))
    }
   }
   await p.click('#language')
  }
  await p.waitForURL(home+'posts/372/')
}
