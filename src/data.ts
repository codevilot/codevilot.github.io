import {getCollection} from 'astro:content'
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/')
export type Language = 'en' | 'ko'
export const locales = [{params:{lang:undefined}},{params:{lang:'ko'}}]
export const rootFor = (lang:Language) => lang==='ko' ? base+'ko/' : base
export const posts = async (lang:Language='en') => {
  const entries=await getCollection(lang==='ko'?'posts':'english')
  return entries.sort((a,b)=>b.data.date.localeCompare(a.data.date)||b.id.localeCompare(a.id))
}
export const link = (id:string,lang:Language='en') => rootFor(lang)+'posts/'+id+'/'
