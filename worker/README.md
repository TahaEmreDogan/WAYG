# WAYG AI Cloudflare Worker

Bu Worker, WAYG AI isteklerini OpenAI API'ye guvenli sekilde tasir.

Kurulum:

1. Cloudflare hesabinda Worker olustur veya bu klasorden deploy et.
2. Secret olarak OpenAI key ekle:

```powershell
npx wrangler secret put OPENAI_API_KEY --cwd worker
```

3. Deploy:

```powershell
npx wrangler deploy --cwd worker
```

4. Deploy sonunda gelen `https://...workers.dev` adresini `app.js` icindeki `AI_ASSISTANT_ENDPOINT` sabitine yaz.

Not: Worker, Firebase ID token dogrular. Giriş yapmayan kullanicilar OpenAI API'ye ulasamaz.
