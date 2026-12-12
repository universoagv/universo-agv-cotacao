# universo-agv-cotacao

Worker `universo-agv-cotacao-v3` — cotação online no EVEX7 via Browser Rendering.

## Deploy

npm install
npx wrangler deploy

## Secrets (configurar uma vez)

npx wrangler secret put COTACAO_LOGIN
npx wrangler secret put COTACAO_SENHA
npx wrangler secret put HEAVEN_API_TOKEN
npx wrangler secret put META_ACCESS_TOKEN
npx wrangler secret put CONTRATAR_KEY
npx wrangler secret put DIAG_KEY
