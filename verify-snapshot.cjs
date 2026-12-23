// Verifies the digest, not the author, creation date or truth of a forecast.
const fs = require('node:fs');
const { createHash } = require('node:crypto');
try {
  if (process.argv.length !== 3) throw Error('Usage: node verify-snapshot.cjs forecast-snapshot.json');
  const envelope = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  if (envelope?.snapshot?.format !== 'exam-intelligence-forecast-v1' ||
      !Array.isArray(envelope.snapshot.records) ||
      !/^[0-9a-f]{64}$/.test(envelope.sha256)) throw Error('Invalid snapshot envelope.');
  const actual = createHash('sha256').update(JSON.stringify(envelope.snapshot)).digest('hex');
  if (actual !== envelope.sha256) throw Error('Digest mismatch: snapshot content differs.');
  console.log('Digest matches. This does not certify the timestamp or authorship.');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
