import type {APIRoute} from 'astro'
import {printResume} from '../../scripts/render-resume.mjs'
import {download} from './download'

export const GET:APIRoute=async ({url})=>{
  const pdf=await printResume('http://localhost:'+url.port)
  return download(pdf,'pdf')
}
