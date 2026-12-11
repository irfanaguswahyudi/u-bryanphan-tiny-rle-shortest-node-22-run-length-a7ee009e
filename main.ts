f=require('fs'),n=f.readdirSync(p='/input/')[0]
f.writeFileSync(`/output/${n.slice(0,-2)}out`,(f.readFileSync(p+n)+'').replace(/\d+\n|(.)\1*/g,(m,c)=>m.length+c||''))