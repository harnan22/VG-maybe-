import { copyFileSync, existsSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

function run(command, args, cwd) {
  const result = spawnSync(command, args, {
    cwd,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  })

  if (result.status !== 0) {
    process.exit(result.status ?? 1)
  }
}

function ensureEnvFile(examplePath, envPath) {
  if (existsSync(envPath)) {
    console.log(`Kept existing ${envPath.replace(`${root}/`, '')}`)
    return
  }

  copyFileSync(examplePath, envPath)
  console.log(`Created ${envPath.replace(`${root}/`, '')}`)
}

console.log('Installing frontend dependencies...')
run('npm', ['install'], join(root, 'frontend'))

ensureEnvFile(join(root, 'frontend/.env.example'), join(root, 'frontend/.env'))
ensureEnvFile(join(root, 'backend/.env.example'), join(root, 'backend/.env'))

console.log(`
Setup files are ready.

Next:
1. Put Supabase URL and anon key in frontend/.env
2. Copy the same values into backend/.env
3. Run backend/supabase/schema.sql in the Supabase SQL Editor
4. Follow SETUP.md
`)
