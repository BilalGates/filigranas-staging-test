import http from 'node:http';

const PORT = Number(process.env.PORT || 3000);
const VERSION = process.env.APP_VERSION || 'v2';
const GIT_SHA = process.env.GIT_SHA || 'dev';

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', version: VERSION, sha: GIT_SHA }));
    return;
  }
  if (req.url === '/version') {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(
      JSON.stringify({
        version: VERSION,
        sha: GIT_SHA,
        hasPlainVar: Boolean(process.env.FILIGRANAS_STAGING_PLAIN),
        hasSecretVar: Boolean(process.env.FILIGRANAS_STAGING_SECRET),
      }),
    );
    return;
  }
  res.writeHead(200, { 'content-type': 'text/plain' });
  res.end(`filigranas-dokploy-staging ${VERSION} (${GIT_SHA})\n`);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`staging-probe listening on :${PORT} version=${VERSION} sha=${GIT_SHA}`);
});
