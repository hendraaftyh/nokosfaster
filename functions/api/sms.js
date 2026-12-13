export async function onRequest(context){
  const url=new URL(context.request.url);
  const id=url.searchParams.get('id');
  const H={'Authorization':'Bearer '+context.env.FIVESIM_API_KEY,'Accept':'application/json'};
  const r=await fetch(`https://5sim.net/v1/user/check/${id}`,{headers:H});
  return new Response(await r.text(),{headers:{'Content-Type':'application/json'}});
}
