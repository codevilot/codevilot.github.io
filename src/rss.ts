import {link,posts,rootFor,type Language} from './data'

const escapeXml=(value:string)=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')

export async function rss(lang:Language,site:URL|undefined){
  const home=new URL(rootFor(lang),site)
  const items=(await posts(lang)).map(({id,data})=>{
    const url=escapeXml(new URL(link(id,lang),site).href)
    return `<item>
      <title>${escapeXml(data.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(data.date).toUTCString()}</pubDate>
      ${data.essay?'<description>'+escapeXml(data.essay.description)+'</description>':''}
      <category>${escapeXml(data.tag)}</category>
    </item>`
  })
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Codevilot — ${lang==='ko'?'기술 글':'Articles'}</title>
    <link>${home}</link>
    <atom:link href="${new URL('rss.xml',home)}" rel="self" type="application/rss+xml"/>
    <language>${lang}</language>
    <description>${lang==='ko'?'로보틱스와 소프트웨어 개발 기록':'Notes on robotics and software engineering'}</description>
    ${items.join('\n    ')}
  </channel>
</rss>`,{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}})
}
