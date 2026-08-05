# EVONEXT - Segurança Eletrônica & CFTV

Landing Page institucional para a **EVONEXT**, especialista em instalação, manutenção e monitoramento de câmeras de segurança (CFTV), redes e controle de acesso.

---

## 🚀 Como Fazer Deploy na Vercel

Os arquivos deste projeto já foram preparados com todas as configurações necessárias para deploy direto e otimizado na **Vercel**.

### Opção 1: Deploy via GitHub / GitLab / Bitbucket (Recomendado)

1. **Suba o código para o seu repositório no GitHub**.
2. Acesse o dashboard da **[Vercel](https://vercel.com)** e clique em **"Add New Project"**.
3. Importe o repositório do projeto.
4. A Vercel detectará automaticamente o framework **Vite**:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Clique em **"Deploy"**.

---

### Opção 2: Deploy via Vercel CLI

1. Instale a CLI da Vercel globalmente (se ainda não tiver):
   ```bash
   npm i -g vercel
   ```
2. Na raiz do projeto, execute:
   ```bash
   vercel
   ```
3. Para deploy em produção:
   ```bash
   vercel --prod
   ```

---

## 🛠️ Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Rodar em modo de desenvolvimento
npm run dev

# Gerar build de produção
npm run build

# Testar o build de produção localmente
npm run preview
```

---

## 📂 Arquivos de Configuração do Deploy
- `vercel.json`: Regras de roteamento SPA (Single Page Application) e pré-configurações do build.
- `.gitignore`: Exclui artefatos de build, dependências e `.vercel`.
