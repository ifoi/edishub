const { spawn } = require('node:child_process');

const children = [
  spawn(process.execPath, ['tests/fixtures/wordpress.cjs'], { stdio: 'inherit' }),
  spawn(process.execPath, [require.resolve('next/dist/bin/next'),
    ...(process.argv[2] === 'build' ? ['build'] : ['dev', '--hostname', '127.0.0.1'])], {
    stdio: 'inherit',
    env: { ...process.env, NEXT_PUBLIC_WORDPRESS_URL: 'http://127.0.0.1:4010', EDISHUB_LOCAL_PREVIEW: '1' },
  }),
];
let stopping = false;
function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  for (const child of children) child.kill('SIGTERM');
  process.exitCode = code;
}
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => stop());
for (const child of children) {
  child.on('error', error => { console.error(error.message); stop(1); });
  child.on('exit', code => stop(code || 0));
}
