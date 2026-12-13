export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const json = (d,s=200)=>new Response(JSON.stringify(d),{status:s,headers:{'Content-Type':'application/json','Access-Control-Allow-Origin':'*'}});
    const H = {'Authorization':'Bearer '+env.FIVESIM_API_KEY,'Accept':'application/json'};

    if(path==='/api/prices'){
      const r=await fetch('https://5sim.net/v1/guest/prices?product=activation',{headers:H});
      return new Response(await r.text(),{headers:{'Content-Type':'application/json'}});
    }
    if(path==='/api/buy' && request.method==='POST'){
      const {country,operator,product}=await request.json();
      const r=await fetch(`https://5sim.net/v1/user/buy/activation/${country}/${operator}/${product}`,{headers:H});
      const d=await r.json();
      if(!d.id) return json({error:'5sim: '+JSON.stringify(d)},400);
      return json({order_id:d.id, phone:d.phone, status:'waiting'});
    }
    if(path==='/api/sms'){
      const id=url.searchParams.get('id');
      const r=await fetch(`https://5sim.net/v1/user/check/${id}`,{headers:H});
      return new Response(await r.text(),{headers:{'Content-Type':'application/json'}});
    }
    if(path==='/api/cancel' && request.method==='POST'){
      const {id}=await request.json();
      await fetch(`https://5sim.net/v1/user/cancel/${id}`,{headers:H});
      return json({ok:true});
    }
    // Kalo bukan /api, balikin ke index.html lu yang cakep itu
    return env.ASSETS.fetch(request);
  }
}
