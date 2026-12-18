export default {
 fetch(request){
  const headers={'Access-Control-Allow-Origin':'*'}
  const raw=new URL(request.url).searchParams.get('nums')
  const n=raw?raw.split(',').map(Number).sort((a,b)=>a-b):[]
  if(!n.every(Number.isFinite))return new Response('Invalid numbers',{status:400,headers})
  return Response.json({code:"TDS-C7A0B9",mean:n.length?Math.floor(n.reduce((a,x)=>a+x,0)/n.length):0},{headers})
 }
}