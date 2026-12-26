import {getCollection} from 'astro:content'
export const root = import.meta.env.BASE_URL.replace(/\/?$/, '/')
export const posts = async () => (await getCollection('posts')).sort((a,b)=>b.data.date.localeCompare(a.data.date))
export const link = (id:string) => root+'posts/'+id+'/'
