export async function onRequest(context){
  const {country,operator,product}=await context.request.json();
  const H={'Authorization':'Bearer '+context.env.FIVESIM_API_KEY,'Accept':'application/json'};
  const r=await fetch(`https://5sim.net/v1/user/buy/activation/${country}/${operator}/${product}`,{headers:H});
  const d=await r.json();
  return new Response(JSON.stringify(d),{headers:{'Content-Type':'application/json'}});
}
