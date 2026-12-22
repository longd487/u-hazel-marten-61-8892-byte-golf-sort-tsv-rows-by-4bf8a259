import{readdirSync as r,readFileSync as f,writeFileSync as w}from'fs'
let i=r('/input')[0]
w('/output/'+i.slice(0,-2)+'out',(f('/input/'+i)+'').slice(0,-1).split('\n').map(s=>[s.split('\t')[1].replace(/\d+/g,m=>'5'+String.fromCharCode((m=BigInt(m)+'').length)+m),s]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]).map(a=>a[1]).join('\n')+'\n')