# Deploy no Netlify - EcoColeta Frontend

Este guia explica como fazer deploy do frontend EcoColeta no Netlify.

## Arquivos de Configuração

Os seguintes arquivos foram criados para facilitar o deploy:

- **`netlify.toml`**: Configuração principal do Netlify (build, publish, redirects)
- **`public/_redirects`**: Arquivo de redirects para SPAs (backup)
- **`.env.example`**: Exemplo de variáveis de ambiente necessárias

## Passos para Deploy

### 1. Criar Conta no Netlify
- Acesse [netlify.com](https://www.netlify.com)
- Crie uma conta (pode usar GitHub, GitLab ou e-mail)

### 2. Conectar Repositório
- No dashboard do Netlify, clique em "Add new site" → "Import an existing project"
- Conecte seu repositório Git (GitHub, GitLab ou Bitbucket)
- Selecione o repositório do projeto

### 3. Configurar Build
O Netlify detectará automaticamente as configurações do `netlify.toml`:
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Base directory**: `ecocoleta-frontend` (se for monorepo)

### 4. Configurar Variáveis de Ambiente
No painel do Netlify, vá em:
- Site settings → Environment variables → Add a variable

Adicione a seguinte variável:
```
VITE_API_URL=https://ecocoleta-api.onrender.com
```

**Importante**: Substitua a URL pela URL real da sua API em produção.

### 5. Deploy
- Clique em "Deploy site"
- Aguarde o build terminar (geralmente 1-3 minutos)
- Seu site estará disponível em uma URL como: `https://seu-site-nome.netlify.app`

## Desenvolvimento Local

Para desenvolvimento local, crie um arquivo `.env.local` na raiz do projeto:

```bash
# .env.local
VITE_API_URL=http://localhost:3000
```

Este arquivo é ignorado pelo Git (veja `.gitignore`).

## Domínio Customizado (Opcional)

Para usar um domínio próprio:
1. No Netlify, vá em Site settings → Domain management
2. Clique em "Add custom domain"
3. Siga as instruções para configurar o DNS

## Troubleshooting

### Rotas não funcionam (404)
- Verifique se o arquivo `public/_redirects` existe
- Verifique se a configuração `[[redirects]]` está no `netlify.toml`

### API não responde
- Verifique se `VITE_API_URL` está configurada corretamente no Netlify
- Verifique se a API backend está online
- Verifique CORS na API (deve permitir origem do Netlify)

### Build falha
- Verifique os logs de build no Netlify
- Teste o build localmente: `npm run build`
- Verifique se todas as dependências estão no `package.json`

## Links Úteis

- [Documentação Netlify](https://docs.netlify.com)
- [Vite Environment Variables](https://vitejs.dev/guide/env-and-mode.html)
- [Netlify Redirects](https://docs.netlify.com/routing/redirects/)
