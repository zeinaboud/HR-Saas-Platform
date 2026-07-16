const dns = require('dns');
const net = require('net');
const host = 'ep-dry-mountain-aii4u5gd.c-4.us-east-1.aws.neon.tech';
const port = 5432;

dns.lookup(host, {all:true}, (err, addresses) => {
  if (err) {
    console.error('DNS error', err);
    process.exit(1);
  }
  console.log('addresses', addresses);
  const s = net.createConnection({host, port}, () => {
    console.log('TCP connected');
    s.end();
  });
  s.on('error', (e) => {
    console.error('TCP error', e.message);
    process.exit(1);
  });
});
