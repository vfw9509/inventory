const assert=require('assert');const norm=s=>String(s||'').trim().toLowerCase().replace(/\s+/g,' ');const normCode=s=>{s=String(s).replace(/\D/g,'');return s.length===13&&s[0]==='0'?s.slice(1):s};const packList=i=>i.packs;const buyPack=i=>i.packs.find(p=>p.buy);
function receiptMatches(items, raw) {
  const q=norm(raw); if(!q)return [];
  const numeric=/^[0-9\s-]+$/.test(q), code=numeric?normCode(q):'';
  const exact=[]; for(const it of items)for(const p of packList(it))if(code&&p.upc&&normCode(p.upc)===code)exact.push({item:it,key:p.key});
  if(exact.length)return exact;
  return items.filter(it=>q.split(' ').every(w=>norm(it.name).includes(w))).sort((a,b)=>Number(norm(b.name)===q)-Number(norm(a.name)===q)||a.name.localeCompare(b.name)).map(it=>({item:it,key:(buyPack(it)||{}).name||'1'}));
}

const a={name:'Miller Lite Bottles',packs:[{key:'1',upc:'012345678905'},{key:'Case',name:'Case',upc:'12345678901234',buy:true}]},b={name:'Miller Lite Cans',packs:[{key:'1',upc:'222222222222'}]};const items=[a,b];assert.equal(receiptMatches(items,'miller lite').length,2);assert.equal(receiptMatches(items,'LITE bottles')[0].item,a);assert.equal(receiptMatches(items,'Miller Lite Bottles')[0].key,'Case');assert.equal(receiptMatches(items,'0012345678905')[0].key,'1');assert.equal(receiptMatches(items,'12345678901234')[0].key,'Case');assert.equal(receiptMatches(items,'unknown').length,0);assert.equal(receiptMatches(items,'').length,0);assert.equal(receiptMatches(items,'999999999999').length,0);console.log('8 receipt search assertions passed');