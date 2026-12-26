import {posts} from '../data'
export async function GET(){
 const index=Object.fromEntries((await posts()).map(p=>[p.id,p.body?.toLowerCase()]))
 return Response.json(index)
}
