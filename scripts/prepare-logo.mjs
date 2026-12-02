import sharp from 'sharp';
import {writeFile} from 'node:fs/promises';
const {data,info}=await sharp('public/lift-original.webp').resize(256,256,{fit:'inside'}).flatten({background:'#ffffff'}).jpeg({quality:90}).toBuffer({resolveWithObject:true});
await writeFile('src/pdfLogo.generated.js','export const pdfLogo = '+JSON.stringify({hex:data.toString('hex').toUpperCase(),width:info.width,height:info.height})+';\n');

for(const size of [192,512])await sharp('public/lift-original.webp').resize(size,size,{fit:'contain',background:'#ffffff'}).png().toFile('public/lift-icon-'+size+'.png');
