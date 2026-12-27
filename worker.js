const headers={"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
const reply=(status,body)=>new Response(JSON.stringify(body),{status,headers});
const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export default {async fetch(request,env){
 const url=new URL(request.url);
 if(url.pathname!=="/api/contact")return env.ASSETS.fetch(request);
 if(request.method!=="POST")return reply(405,{error:"Método no permitido."});
 if(request.headers.get("Origin")!==url.origin)return reply(403,{error:"Solicitud no autorizada."});
 if(!(request.headers.get("Content-Type")||"").startsWith("application/json"))return reply(415,{error:"Formato no válido."});
 if(Number(request.headers.get("Content-Length")||0)>16000)return reply(413,{error:"Mensaje demasiado largo."});
 let data;try{
  const reader=request.body?.getReader();if(!reader)return reply(400,{error:"Datos no válidos."});
  const chunks=[];let size=0;
  while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>16000){await reader.cancel().catch(()=>{});return reply(413,{error:"Mensaje demasiado largo."})}chunks.push(value);}
  const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
  data=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));
 }catch{return reply(400,{error:"Datos no válidos."})}
 if(!data||typeof data!=="object"||Array.isArray(data))return reply(400,{error:"Datos no válidos."});
 if(data.website)return reply(200,{ok:true});
 if(data.privacy_consent!==true)return reply(400,{error:"Debes aceptar la política de privacidad."});
 const fields=["nombre","apellidos","correo","telefono","tipo","mensaje"];
 if(fields.some(k=>typeof data[k]!=="string"||!data[k].trim()))return reply(400,{error:"Completa todos los campos."});
 const d=Object.fromEntries(fields.map(k=>[k,data[k].trim()]));
 if(d.nombre.length>100||d.apellidos.length>150||d.correo.length>254||d.telefono.length>40||d.mensaje.length>3000||!["Empresa","Persona natural"].includes(d.tipo)||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.correo))return reply(400,{error:"Revisa los datos ingresados."});
 if(!env.RESEND_API_KEY||!env.CONTACT_FROM)return reply(503,{error:"El servicio de contacto aún no está configurado. Inténtalo más tarde."});
 const html=`<h2>Nuevo contacto Taldev Consulting</h2><p><b>Nombre:</b> ${escape(d.nombre)} ${escape(d.apellidos)}</p><p><b>Correo:</b> ${escape(d.correo)}</p><p><b>Teléfono:</b> ${escape(d.telefono)}</p><p><b>Tipo:</b> ${escape(d.tipo)}</p><p><b>Mensaje:</b><br>${escape(d.mensaje).replace(/\n/g,"<br>")}</p>`;
 try{const res=await fetch("https://api.resend.com/emails",{method:"POST",headers:{"Authorization":`Bearer ${env.RESEND_API_KEY}`,"Content-Type":"application/json"},body:JSON.stringify({from:env.CONTACT_FROM,to:["rfaray@taldevconsulting.cl"],reply_to:d.correo,subject:"Nuevo contacto desde Taldev Consulting",html})});if(!res.ok)return reply(502,{error:"No fue posible enviar el mensaje. Inténtalo nuevamente."});return reply(200,{ok:true})}catch{return reply(502,{error:"No fue posible enviar el mensaje. Inténtalo nuevamente."})}
}};