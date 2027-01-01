import type {APIRoute} from 'astro'
import {link,posts,rootFor} from '../data'

export const GET:APIRoute=async ({site})=>{
  const urls:string[]=[]
  function add(path:string,updated?:string){
    const loc=new URL(path,site).href.replaceAll('&','&amp;')
    urls.push(`<url><loc>${loc}</loc>${updated?'<lastmod>'+updated+'</lastmod>':''}</url>`)
  }
  for(const lang of ['en','ko'] as const){
    add(rootFor(lang))
    add(rootFor(lang)+'tools/')
    for(const {id,data} of await posts(lang))add(link(id,lang),data.essay?.updated)
  }
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls.join('\n  ')}
</urlset>`,{headers:{'Content-Type':'application/xml; charset=utf-8'}})
}
