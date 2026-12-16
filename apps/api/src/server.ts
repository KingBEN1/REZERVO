import { createApp } from './app.js';
import { env } from './config.js';
import { prisma } from './db.js';
import { ensurePlatformDefaults } from './services/platform-defaults.service.js';

const app = createApp();
const server = app.listen(env.PORT, async () => {
  try {
    await ensurePlatformDefaults();
    console.info(`Rezervo API listening on :${env.PORT}`);
  } catch (error) {
    console.error({ error }, 'Unable to initialise required platform defaults');
  }
});

async function shutdown(signal: string) {
  console.info(`${signal} received: closing server`);
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}
process.on('SIGTERM', () => void shutdown('SIGTERM'));
process.on('SIGINT', () => void shutdown('SIGINT'));
