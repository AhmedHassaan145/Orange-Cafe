const { randomBytes, scryptSync } = require('node:crypto');
const readline = require('node:readline');

const prompt = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

prompt.question('Enter a strong admin password (minimum 12 characters): ', (password) => {
  prompt.close();

  if (password.length < 12) {
    console.error('Password must be at least 12 characters.');
    process.exitCode = 1;
    return;
  }

  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 64).toString('hex');
  console.log(`scrypt:${salt}:${hash}`);
});
