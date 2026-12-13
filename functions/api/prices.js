export async function onRequest(context){
  const H={'Authorization':'Bearer '+context.env.FIVESIM_API_KEY,'Accept':'application/json'};
  const r=await fetch('https://5sim.net/v1/guest/prices?product=activation&country=indonesia',{headers:H});
  const t=await r.text();
  return new Response(t,{headers:{'Content-Type':'application/json'}});
}
