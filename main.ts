import{readdirSync as Q,readFileSync as L,writeFileSync as P}from"fs";
let[f]=Q("/input"),b=L("/input/"+f);
b=b.map(c=>((c|32)-97>>>0)<26?c^32:c);
P("/output/"+f.slice(0,-2)+"out",b);
