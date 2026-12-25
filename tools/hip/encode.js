const {cv,times,draw}=require('./draw'),{once}=require('events')
let k=+process.argv[2]
;(async()=>{for(let j=0;j<times[k]*20;j++){draw(k,j/20);if(!process.stdout.write(cv.data()))await once(process.stdout,'drain')}})()
