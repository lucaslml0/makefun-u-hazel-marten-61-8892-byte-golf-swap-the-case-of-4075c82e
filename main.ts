import f from'fs'
f.writeFileSync('/output/'+f.readdirSync('/input')[0].slice(0,-2)+'out',f.readFileSync('/input/'+f.readdirSync('/input')[0]).map(b=>b^((b|32)-97>>>0<26)*32))