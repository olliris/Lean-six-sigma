import assert from "node:assert/strict";
import worker from "./worker.mjs";
const origin="https://olliris.github.io";
const env={OPENAI_API_KEY:"mock-api-key",TUTOR_ACCESS_TOKEN:"mock-access",TUTOR_LIMITER:{limit:async()=>({success:true})}};
let calls=0;
const original=globalThis.fetch;
globalThis.fetch=async (url,options)=>{
 ++calls;assert.equal(url,"https://api.openai.com/v1/responses");
 assert.equal(options.headers.Authorization,"Bearer mock-api-key");
 const b=JSON.parse(options.body);assert.equal(b.store,false);assert.equal(b.max_output_tokens,800);
 assert(b.input[0].content.includes("F01"));assert(b.input[0].content.includes("pourcentage"));assert(b.input[0].content.includes("Explique"));
 return Response.json({output:[{type:"message",content:[{type:"output_text",text:"Réponse simulée, pas de requête réelle."}]}]});
};
try{
 function req(body={unit:"F01",question:"Explique le pourcentage"},token="mock-access",o=origin){return new Request("https://example.test/tutor",{method:"POST",headers:{Origin:o,Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify(body)})}
 assert.equal((await worker.fetch(req(undefined,undefined,"https://bad.test"),env)).status,403);
 assert.equal((await worker.fetch(req(undefined,"bad"),env)).status,401);
 assert.equal((await worker.fetch(req(),{})).status,503);
 assert.equal((await worker.fetch(req(),{...env,TUTOR_LIMITER:{limit:async()=>({success:false})}})).status,429);
 assert.equal((await worker.fetch(req({unit:"FAKE",question:"?"}),env)).status,400);
 assert.equal((await worker.fetch(req({unit:"F01",question:"x".repeat(5000)}),env)).status,400);
 assert.equal(calls,0);
 const r=await worker.fetch(req(),env);assert.equal(r.status,200);assert.equal(r.headers.get("Access-Control-Allow-Origin"),origin);assert.equal((await r.json()).unit,"F01");assert.equal(calls,1);
 console.log("PASS Worker: origin, auth, missing settings, quota, input bounds, context, OpenAI mock. No actual API call.");
}finally{globalThis.fetch=original}
