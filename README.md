# Site OKAA

Site institucional em Next.js, TypeScript e Tailwind CSS, preparado para Vercel e futura integração com Supabase.

## Rodar localmente

Requer Node.js 20 ou superior.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Acesse `http://localhost:3000`. Para validar a versão de produção: `npm run build`.

## Logo

Copie o logo original para `public/logo-okaa.png`. O componente usa largura automática e `object-contain`, preservando a proporção. Enquanto o arquivo não existir, uma marca tipográfica de apoio é exibida.

## Variáveis de ambiente

- `NEXT_PUBLIC_SITE_URL`: endereço público do site.
- `NEXT_PUBLIC_WHATSAPP_URL`: link completo `https://wa.me/...`; sem valor, o botão não aparece.
- `NEXT_PUBLIC_SUPABASE_URL`: URL do projeto Supabase.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: chave pública/anon do Supabase.

Nunca exponha a `service_role` no navegador. A base do cliente está em `src/lib/supabase.ts`.

## Publicar na Vercel

1. Envie esta pasta para um repositório Git.
2. Importe o repositório na Vercel.
3. Cadastre as mesmas variáveis em Project Settings → Environment Variables.
4. Faça o deploy; a Vercel detectará Next.js automaticamente.

## Conteúdo

As frentes e serviços ficam centralizados em `src/data/site.ts`. Páginas, componentes e estilos estão em `src/app` e `src/components`.
