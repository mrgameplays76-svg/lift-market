// Generador PDF local: A4, tipografía estándar, logo vectorial y paginación.

const RED='0.835 0.118 0.196', INK='0.125 0.13 0.15', MUTED='0.34 0.37 0.41', LINE='0.88 0.89 0.91', LIGHT='0.96 0.97 0.98';
const enc=s=>String(s??'').replace(/[^\x20-\x7e\u00a0-\u00ff]/g,'?').replace(/[\\()]/g,'\\$&').replace(/[\u00a0-\u00ff]/g,c=>'\\'+c.charCodeAt(0).toString(8).padStart(3,'0'));
function wrap(s,max){const rows=[];for(const para of String(s??'').split(/\r?\n/)){let cur='';for(let word of para.split(/\s+/).filter(Boolean)){if(cur && cur.length+1+word.length>max){rows.push(cur);cur='';}while(word.length>max){rows.push(word.slice(0,max));word=word.slice(max);}if(word)cur+=(cur?' ':'')+word;}rows.push(cur||' ');}return rows;}
function createReservationPDF(data){
 const {name='',company='',email='',note='',items=[],date=new Date().toLocaleDateString('es-CL')}=data;
 const priced=!!data.totals, title=data.kind==='invoice'?'Factura simulada':data.kind==='quote'?'Cotización comercial':'Solicitud de reserva', money=n=>String.fromCharCode(36)+Number(n).toLocaleString('es-CL'), state=data.kind==='invoice'?'SIN VALIDEZ TRIBUTARIA':(data.status||'PENDIENTE DE CONFIRMACIÓN').toUpperCase();
 const pages=[];let cmds=[],y=0;
 const text=(x,t,s,size=10,bold=false,color=INK)=>cmds.push(`${color} rg BT /${bold?'F2':'F1'} ${size} Tf ${x} ${842-t} Td (${enc(s)}) Tj ET`);
 const rect=(x,t,w,h,color)=>cmds.push(`${color} rg ${x} ${842-t-h} ${w} ${h} re f`);
 const line=(x,t,x2,t2,color=LINE,w=0.7)=>cmds.push(`${color} RG ${w} w ${x} ${842-t} m ${x2} ${842-t2} l S`);
 const section=(s)=>{text(42,y,s,11,true,RED);y+=16;};
 const start=()=>{cmds=[];rect(0,0,595,7,RED);rect(42,33,37,37,RED);cmds.push('1 1 1 RG 1.4 w 50 779 21 23 re S');line(60.5,40,60.5,63,'1 1 1',1.3);line(53,49,56,46,'1 1 1',1.3);line(56,46,59,49,'1 1 1',1.3);line(56,46,56,57,'1 1 1',1.3);line(63,54,66,57,'1 1 1',1.3);line(66,57,69,54,'1 1 1',1.3);line(66,57,66,46,'1 1 1',1.3);text(89,55,'lift',27,true);text(123,55,'market',27,true,RED);text(90,68,'REPUESTOS EN ALTURA',8,true,MUTED);text(425,46,'SOLICITUD COMERCIAL',9,true,MUTED);text(425,62,date,10,false);line(42,86,553,86);text(42,115,'Solicitud de reserva',25,true);rect(42,131,511,31,LIGHT);text(54,150,'PENDIENTE DE CONFIRMACIÓN',10,true,RED);text(330,150,'Inventario referencial / Demo',9,false,MUTED);y=190;};
 const finish=()=>{pages.push(cmds);};
 const next=()=>{finish();start();};
 const ensure=h=>{if(y+h>766){next();return true;}return false;};
 const field=(label,value)=>{const lines=wrap(value||'No indicado',66);ensure(35);text(42,y,label,9,true,MUTED);y+=14;for(const l of lines){if(ensure(16)){text(42,y,label+' (continuación)',9,true,MUTED);y+=14;}text(42,y,l,10);y+=14;}y+=7;};
 const tableHeader=()=>{section('02 / REPUESTOS SOLICITADOS');rect(42,y,511,27,INK);text(52,y+17,'CÓDIGO',9,true,'1 1 1');text(160,y+17,'DESCRIPCIÓN / REPUESTO',9,true,'1 1 1');text(485,y+17,'CANT.',9,true,'1 1 1');y+=27;};
 start();section('01 / DATOS DEL SOLICITANTE');field('Nombre',name);field('Empresa',company);field('Correo electrónico',email);if(data.rut)field('RUT referencial',data.rut);if(data.phone)field('Teléfono',data.phone);if(data.address)field('Dirección referencial',data.address);if(data.kind==='quote')field('Vigencia',data.validUntil);y+=8;ensure(76);tableHeader();
 items.forEach((p,i)=>{const codes=wrap(p.sku,13),names=wrap(p.name,44),n=Math.max(codes.length,names.length);for(let k=0;k<n;){if(y+29>766){next();tableHeader();}const take=Math.min(n-k,Math.max(1,Math.floor((766-y-12)/14)));const h=take*14+12;rect(42,y,511,h,i%2?LIGHT:'1 1 1');for(let j=0;j<take;j++){if(codes[k+j])text(52,y+15+j*14,codes[k+j],9,true);if(names[k+j])text(160,y+15+j*14,names[k+j],10);}if(k===0)text(485,y+15,String(p.qty),11,true);line(42,y+h,553,y+h);y+=h;k+=take;}});
 y+=15;ensure(44);rect(42,y,511,38,LIGHT);text(54,y+23,`${items.length} referencia(s) seleccionada(s)`,10,false,MUTED);text(330,y+23,'TOTAL UNIDADES',10,true);text(504,y+24,items.reduce((a,p)=>a+Number(p.qty||0),0),15,true,RED);y+=62;
 ensure(50);section('03 / OBSERVACIONES');for(const l of wrap(note||'Sin observaciones.',73)){if(ensure(18)){section('03 / OBSERVACIONES (CONT.)');}text(42,y,l,10);y+=15;}y+=14;
 ensure(60);rect(42,y,511,48,LIGHT);text(54,y+17,'Importante',10,true);text(54,y+31,'Esta solicitud no confirma stock, precio, reserva ni condiciones de retiro.',9,false,MUTED);text(54,y+42,'El equipo de Lift Market debe validar la disponibilidad.',9,false,MUTED);finish();
 const objects=['<< /Type /Catalog /Pages 2 0 R >>',`<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_,i)=>`${5+i*2} 0 R`).join(' ')}] >>`,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'];
 pages.forEach((page,i)=>{cmds=page;line(42,788,553,788);text(42,805,'LIFT MARKET  /  Repuestos para ascensores',9,true,MUTED);text(480,805,`Página ${i+1} / ${pages.length}`,9,false,MUTED);text(42,820,'Documento de demostración. No válido como comprobante de pago.',8,false,MUTED);const stream=cmds.join('\n')+'\n';objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6+i*2} 0 R >>`,`<< /Length ${stream.length} >>\nstream\n${stream}endstream`);});
 let pdf='%PDF-1.4\n';const offsets=[0];objects.forEach((o,i)=>{offsets.push(pdf.length);pdf+=`${i+1} 0 obj\n${o}\nendobj\n`;});const xref=pdf.length;pdf+=`xref\n0 ${offsets.length}\n0000000000 65535 f \n`+offsets.slice(1).map(x=>`${String(x).padStart(10,'0')} 00000 n \n`).join('')+`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
 return new Blob([pdf],{type:'application/pdf'});
}
const PDF_NAME='LiftMarket-solicitud-reserva.pdf';
function downloadPDF(data){const blob=createReservationPDF(data),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=PDF_NAME;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}
async function sharePDF(data,phone){const file=new File([createReservationPDF(data)],PDF_NAME,{type:'application/pdf'});if(navigator.share && navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file],title:'Solicitud de reserva - Lift Market',text:'Solicitud de repuestos para Lift Market. WhatsApp comercial: +'+phone});return 'shared';}catch(e){if(e.name==='AbortError')return 'cancelled';}}downloadPDF(data);return 'downloaded';}

export {createReservationPDF, downloadPDF, sharePDF, PDF_NAME};
