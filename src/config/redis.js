import { createClient } from 'redis';

const client = createClient({
  url: process.env.REDIS_URL, // Upstash endpoint
  socket: {
    tls: true,   // required for rediss://
    rejectUnauthorized: false, // Upstash uses a trusted cert
  }
});

client.on('error', (err) => console.error('Redis Error:', err));
client.on('connect', () => console.log('Connected to Upstash Redis'));

await client.connect();

export default client;
