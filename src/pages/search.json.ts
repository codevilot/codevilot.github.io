import {posts} from '../data'
export async function GET(){
 const entries=await Promise.all([posts('ko'),posts('en')])
 const index:Record<string,string>={}
 for(const post of entries.flat()){
   index[post.id]=(index[post.id]||'')+' '+post.data.title.toLowerCase()+' '+(post.body||'').toLowerCase()
 }
 return Response.json(index)
}
