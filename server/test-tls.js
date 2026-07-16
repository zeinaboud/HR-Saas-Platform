const tls = require('tls');
const host = 'ep-dry-mountain-aii4u5gd.c-4.us-east-1.aws.neon.tech';
const port = 5432;
const socket = tls.connect({ host, port, rejectUnauthorized: false }, () => {
  console.log('TLS connected', socket.authorized, socket.authorizationError);
  socket.end();
});
socket.on('error', (err) => {
  console.error('TLS error', err.message);
  process.exit(1);
});
