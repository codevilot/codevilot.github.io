import {BorderStyle,Document,ExternalHyperlink,LineRuleType,Packer,Paragraph,TabStopType,TextRun} from 'docx'
import {profile as p,experience,sections} from '../../../resume/profile'
import {download} from '../../../resume/download'

const ink='171717',muted='515151',red='C93230'
const run=(text:string,bold=false,size=20,color=ink)=>new TextRun({
  text,bold,size,color,language:{eastAsia:'ko-KR'},font:{ascii:'Arial',hAnsi:'Arial',eastAsia:'Malgun Gothic'},
})
type Inline=TextRun|ExternalHyperlink
const row=(children:Inline[],before=0,after=0,line=280)=>new Paragraph({
  children,spacing:{before,after,line,lineRule:LineRuleType.EXACT},tabStops:[{type:TabStopType.LEFT,position:2040}],
})
const heading=(name:string)=>new Paragraph({
  children:[run(name,true,24,red)],keepNext:true,spacing:{before:110,after:60,line:350,lineRule:LineRuleType.EXACT},
  border:{bottom:{style:BorderStyle.SINGLE,color:ink,size:6,space:3}},
})
const link=(label:string,url:string)=>new ExternalHyperlink({link:url,children:[run(label,false,18,muted)]})

export async function GET(){
  const children=[
    row([run(p.name,true,48),run('.',true,48,red)],0,60,680),
    row([run(p.role,true,26)],0,55,380),
    row([link(p.email,'mailto:'+p.email),run('     '),link(p.github,'https://'+p.github),
      run('     '),link(p.blog,'https://'+p.blog+'/ko/'),run('     '),link('LinkedIn','https://'+p.linkedin+'/')],0,130),
    ...p.summary.map(line=>row([run(line)])),
    heading('경력'),
  ]
  for(const job of experience){
    children.push(row([run(job.company,true,23),run('    '+job.role+'    '+job.period,false,18,muted)],90,40,320))
    for(const [title,text] of job.items){
      children.push(row([run(title+'  ',true),run(text,false,20,muted)],35))
    }
  }
  for(const section of sections){
    children.push(heading(section.title))
    for(const [title,text,url] of section.rows){
      children.push(row([url?link(title,url):run(title,true,18,muted),run('\t'),run(text,false,19)],25))
    }
  }
  const document=new Document({
    creator:p.name,title:p.name+' 이력서',
    sections:[{children,properties:{page:{
      size:{width:11906,height:16838},margin:{top:670,bottom:670,left:810,right:810},
    }}}],
  })
  return download(await Packer.toBuffer(document),'docx')
}
