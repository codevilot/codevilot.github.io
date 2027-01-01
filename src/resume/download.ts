export function download(data:Uint8Array,format:'pdf'|'docx'){
  const type=format==='pdf'?'pdf':'vnd.openxmlformats-officedocument.wordprocessingml.document'
  return new Response(new Uint8Array(data),{headers:{
    'Content-Type':'application/'+type,
    'Content-Disposition':'attachment; filename="Baek-Namheon-Resume.'+format+'"',
    'Cache-Control':'private, no-store',
    'X-Robots-Tag':'noindex',
  }})
}
