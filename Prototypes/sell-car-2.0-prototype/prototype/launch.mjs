import { createServer } from 'vite';
const server = await createServer({
  root: '/Users/mac/Documents/Syarah Workspace/sell-car-2.0-prototype/prototype',
  server: { port: 5173 },
});
await server.listen();
server.printUrls();
