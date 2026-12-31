# Site OKA Engenharia

Site institucional em Next.js, TypeScript e Tailwind CSS, preparado para deploy na Vercel.

## Rodar localmente

Requer Node.js 20 ou superior.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Acesse `http://localhost:3000`. Para validar a produção, execute `npm run build`.

## Identidade

- Logotipo principal: `public/logo-oka-brand.png`
- Logotipo para fundo escuro: `public/logo-oka-inverse.png`
- Favicon: `public/favicon-oka.png`

## Variáveis de ambiente

- `NEXT_PUBLIC_SITE_URL`: use `https://oka.eng.br` em produção.
- `NEXT_PUBLIC_WHATSAPP_URL`: reservado para futura parametrização de contato.
- `NEXT_PUBLIC_SUPABASE_URL`: URL pública do Supabase, caso necessário.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: chave pública do Supabase, caso necessário.

Nunca exponha chave `service_role` no cliente.

## Publicação

Veja `README-OKA-MIGRACAO.md` para instruções de migração e configuração de domínio.
