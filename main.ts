import fs from'fs'
fs.writeFileSync('/output/'+fs.readdirSync('/input')[0].slice(0,-2)+'out',fs.readFileSync('/input/'+fs.readdirSync('/input')[0]).map(b=>(b|32)-97>>>0<26?b^32:b))