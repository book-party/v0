import * as stun from 'stun';

const server = stun.createServer()

server.on('bindingRequest', (req:any, rinfo:any)=>{
    console.log('bindingRequest received.', req, rinfo, rinfo.address, rinfo.port)
    server.send(stun.createBindingResponse(req, rinfo), rinfo.port, rinfo.address)
});

server.listen(8080, ()=>{
    console.log('STUN server is listening on port 8080')
})
