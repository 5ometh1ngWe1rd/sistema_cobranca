const { spawnSync } = require('child_process');
require('dotenv').config();

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL environment variable is not set');
  process.exit(1);
}

const res = spawnSync('npx', ['prisma', 'migrate', 'deploy'], { stdio: 'inherit', shell: true });
if (res.status !== 0) process.exit(res.status);

const gen = spawnSync('npx', ['prisma', 'generate'], { stdio: 'inherit', shell: true });
process.exit(gen.status);
