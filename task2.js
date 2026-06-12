const fs=require("fs"),crypto=require("crypto"),E="joynag151@gmail.com";
const H=fs.readdirSync(__dirname).filter(f=>f.endsWith('.data')).map(f=>crypto.createHash("sha3-256").update(fs.readFileSync(f)).digest("hex").toLowerCase());
const K=h=>{let p=1n;for(let i=0;i<h.length;i++)p*=BigInt(parseInt(h[i],16))+1n;return p;};
H.sort((a,b)=>(K(a)<K(b)?-1:K(a)>K(b)?1:0));
console.log(`!task2 ${E} ${crypto.createHash("sha3-256").update(H.join('')+E).digest("hex").toLowerCase()}`);
