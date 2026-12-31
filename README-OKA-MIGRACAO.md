# Migração de identidade — OKA Engenharia

Este pacote foi preparado a partir da árvore `main` do repositório `felipebuso7/okaa`, examinada em 31/12/2026.

## O que muda

- Marca exibida: OKA (não mais a marca anterior).
- Dois logotipos fornecidos pelo proprietário, com fundo transparente, convertidos para PNG.
- SEO, metadados Open Graph e favicon da OKA.
- Home, navegação, rodapé e páginas principais com uma narrativa condizente com uma empresa em formação.
- E-mail atualizado para contato@oka.eng.br por solicitação do proprietário; confirmar a configuração da caixa postal e do DNS de e-mail. Redes sociais antigas omitidas até validação.
- Mantido link de WhatsApp já existente no projeto (confirme se ainda é o número empresarial correto).
- Supabase não recebe nenhuma migração; a aplicação existente não mostrou uso ativo nas páginas examinadas.

## Aplicar

1. Faça backup ou crie uma branch no repositório `felipebuso7/okaa`.
2. Copie os arquivos deste pacote para a raiz do projeto, preservando a estrutura e substituindo os arquivos de mesmo nome.
3. Instale dependências e rode `npm run build`.
4. Faça commit na branch, abra PR e teste o Preview Deployment na Vercel.
5. Ajuste `NEXT_PUBLIC_SITE_URL=https://oka.eng.br` nas variáveis de produção e preview (conforme o ambiente), depois redeploy.
6. Em Vercel → Settings → Domains, adicione `oka.eng.br` e `www.oka.eng.br`, configure os DNS conforme a Vercel instruir e só depois defina o domínio principal.
7. Se o domínio anterior ainda estiver sob seu controle, crie redirecionamento 301 para o novo, preservando caminhos.
8. Verifique as páginas e os links. Configure e teste e-mail e redes antes de publicá-los.
9. Confirme os serviços contratados e responsável técnico antes de apresentar serviços regulados como disponíveis.

## Observações

- O nome interno do repositório GitHub pode permanecer `okaa` sem afetar a marca no site. Renomear o repo é opcional e pode interferir em integrações.
- Não altere configurações do Supabase apenas por causa da marca: confirme callbacks, URLs autorizadas e uso real antes de tocar no projeto.
- O arquivo `public/favicon-oka.png` usa recorte da própria marca anexada, sem inventar outra logo.
- O documento não confirma que o domínio já foi apontado à Vercel.
