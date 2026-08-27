# CelFix — Site + Painel Administrativo (CMS)

Site institucional de uma assistência técnica de celulares ("CelFix") com um **painel administrativo (CMS) embutido**, que permite editar todo o conteúdo do site (textos, cores, imagens, serviços, depoimentos, FAQ, planos e contato) sem tocar em código. As alterações publicadas no painel refletem **em tempo real** no site público, via Firebase Firestore.

É uma SPA 100% front-end (React + Vite): não existe backend próprio — o Firebase (Auth + Firestore) faz o papel de backend-as-a-service. O build final é compilado em **um único arquivo `index.html`** autocontido (via `vite-plugin-singlefile`), o que facilita hospedar em praticamente qualquer lugar ou embutir em outro site.

## Funcionalidades principais

- **Site público em uma página** (scroll único) com seções animadas: Hero, Destaques, Sobre, Serviços, Marcas atendidas, Processo de reparo, Planos/Preços, Depoimentos, FAQ e Contato.
- **Painel administrativo (`/admin`)** com login e edição visual de:
  - Textos de todas as seções do site
  - Paleta de cores (inclusive extração automática de cores a partir da logo)
  - Imagens (Sobre, Destaques, Serviços, Depoimentos) via upload (convertido para base64) ou URL
  - Listas gerenciáveis: Serviços, Depoimentos, FAQ, Planos e dados de Contato
- **Publicação em tempo real**: o painel escreve em um documento único no Firestore, e o site público está inscrito (`onSnapshot`) nesse documento — qualquer alteração publicada aparece instantaneamente para quem estiver no site, sem novo deploy.
- **Modo offline / sem Firebase configurado**: se as variáveis de ambiente do Firebase não estiverem definidas, o sistema cai automaticamente para `localStorage` (conteúdo) e `sessionStorage` (sessão de login), permitindo rodar e testar tudo localmente sem depender de um projeto Firebase real.
- Animações ricas com GSAP/ScrollTrigger, Framer Motion e scroll suave via Lenis.

## Índice

- [Stack tecnológica](#stack-tecnológica)
- [Pré-requisitos](#pré-requisitos)
- [Como começar](#como-começar)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Arquitetura](#arquitetura)
- [Como funciona o CMS (Firestore)](#como-funciona-o-cms-firestore)
- [Rotas / navegação](#rotas--navegação)
- [Scripts disponíveis](#scripts-disponíveis)
- [Autenticação e segurança](#autenticação-e-segurança)
- [Build e deploy](#build-e-deploy)
- [Solução de problemas](#solução-de-problemas)
- [Débitos técnicos / avisos conhecidos](#débitos-técnicos--avisos-conhecidos)

## Stack tecnológica

| Camada | Tecnologia |
| --- | --- |
| Linguagem | TypeScript 7 |
| UI | React 19.2 + React DOM 19.2 |
| Build/dev server | Vite 8 (`@vitejs/plugin-react`) |
| Build de arquivo único | `vite-plugin-singlefile` (inlina JS/CSS no `index.html`) |
| Estilo | Tailwind CSS v4 (configuração CSS-first via `@theme`, sem `tailwind.config.js`) |
| Backend-as-a-Service | Firebase (Authentication + Cloud Firestore) |
| Animações | GSAP + ScrollTrigger, Framer Motion |
| Scroll suave | Lenis |
| Utilitários | `clsx` + `tailwind-merge` (helper `cn`) |
| Roteamento | Nenhuma lib — decisão manual por URL (ver [Rotas](#rotas--navegação)) |
| Lint/testes | Não configurado (sem ESLint, Prettier ou test runner) |

## Pré-requisitos

- **Node.js 20+** (testado com Node 22)
- Um gerenciador de pacotes — **npm** ou **pnpm** (o repositório tem lockfiles dos dois, veja o aviso em [Débitos técnicos](#débitos-técnicos--avisos-conhecidos))
- Uma conta e projeto no **Firebase** (opcional para desenvolvimento local — o app funciona sem isso usando armazenamento local, mas é necessário para persistência real e para múltiplos usuários/dispositivos)

## Como começar

### 1. Clonar o repositório

```bash
git clone https://github.com/carlosresendeP/Loja-de-reparos-cel-painel-adm.git
cd Loja-de-reparos-cel-painel-adm
```

### 2. Instalar dependências

Com npm:

```bash
npm install
```

Ou com pnpm:

```bash
pnpm install
```

> Use apenas um dos dois de forma consistente — não alterne entre `npm install` e `pnpm install` no mesmo checkout, pois isso gera divergência entre `package-lock.json` e `pnpm-lock.yaml`.

### 3. Configurar variáveis de ambiente

Copie o arquivo de exemplo:

```bash
cp .env.example .env
```

Preencha com as credenciais do seu projeto Firebase (veja a tabela completa em [Variáveis de ambiente](#variáveis-de-ambiente)). Se você só quer rodar o site/admin localmente para testar a interface, pode **deixar o `.env` em branco** — o sistema usa automaticamente `localStorage`/`sessionStorage` como fallback (login aceita qualquer e-mail + senha com 6+ caracteres nesse modo).

### 4. Rodar o servidor de desenvolvimento

```bash
npm run dev
```

Isso inicia o Vite em `http://localhost:5173` (porta padrão do Vite).

- Site público: `http://localhost:5173/`
- Painel administrativo: `http://localhost:5173/admin` (ou `?admin` / `#admin` na URL)

### 5. Build de produção

```bash
npm run build
```

Gera `dist/index.html` — um único arquivo HTML autocontido com todo o CSS e JS inlinado (graças ao `vite-plugin-singlefile`). Não há outros arquivos de assets além dele (imagens do site vêm de URLs externas ou de base64 salvo no Firestore).

### 6. Pré-visualizar o build de produção

```bash
npm run preview
```

Sobe um servidor local servindo o conteúdo de `dist/` para conferência antes do deploy.

## Variáveis de ambiente

Todas as variáveis usam o prefixo `VITE_` (exigido pelo Vite para expor variáveis ao código do navegador) e são lidas em um único lugar: [src/admin/lib/firebase.ts](src/admin/lib/firebase.ts).

| Variável | Obrigatória? | Descrição |
| --- | --- | --- |
| `VITE_FIREBASE_API_KEY` | Sim* | Chave de API do projeto Firebase (Configurações do projeto → Geral → apps da Web) |
| `VITE_FIREBASE_AUTH_DOMAIN` | Sim* | Domínio de autenticação, formato `SEU-PROJETO.firebaseapp.com` |
| `VITE_FIREBASE_PROJECT_ID` | Sim* | ID do projeto Firebase |
| `VITE_FIREBASE_STORAGE_BUCKET` | Não | Bucket do Firebase Storage (não usado ativamente hoje — imagens são salvas como base64 no Firestore, não no Storage) |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Não | Sender ID do Firebase Cloud Messaging |
| `VITE_FIREBASE_APP_ID` | Não | ID do app dentro do projeto Firebase |

\* Se `API_KEY`, `AUTH_DOMAIN` ou `PROJECT_ID` estiverem ausentes, `getFirebase()` retorna `{ app: null, auth: null, db: null }` e **todo o sistema degrada graciosamente** para modo local (sem Firebase real):

- Autenticação: login aceita qualquer e-mail + senha com 6 ou mais caracteres, sessão salva em `sessionStorage` (`codermax.admin.session`).
- Conteúdo do CMS: lido/gravado em `localStorage` (`codermax.site.content`) em vez do Firestore.

Isso é conveniente para desenvolvimento, mas **nunca deve acontecer em produção** — sem as variáveis configuradas, qualquer pessoa consegue "logar" no `/admin` de produção.

### Onde obter as credenciais do Firebase

1. Acesse o [Firebase Console](https://console.firebase.google.com/).
2. Crie (ou selecione) um projeto.
3. Em **Authentication → Sign-in method**, habilite o provedor **E-mail/senha**.
4. Em **Authentication → Users**, crie o(s) usuário(s) que poderão acessar o `/admin`.
5. Em **Firestore Database**, crie um banco (modo produção recomendado) — o app usa o documento `cms/celfix`.
6. Em **Configurações do projeto → Geral → Seus apps**, registre um app Web e copie as chaves para o `.env`.

## Arquitetura

### Estrutura de diretórios

```
├── index.html                 # HTML raiz servido pelo Vite (lang="pt-BR")
├── vite.config.ts             # plugins: react, tailwindcss, singlefile; alias "@" -> "./src"
├── tsconfig.json              # strict mode, alias @/*, jsx react-jsx
├── .env.example                # template das variáveis Firebase
├── backup/
│   └── PhoneStage.tsx          # versão antiga/alternativa, não é importada pelo app
├── dist/                       # saída do build (index.html único, gerado)
└── src/
    ├── main.tsx                 # ponto de entrada: monta <App /> no <div id="root">
    ├── App.tsx                  # decide entre site público e painel admin
    ├── index.css                # entrada do Tailwind v4 + tokens de design (@theme)
    ├── vite-env.d.ts             # tipagem de import.meta.env e de módulos *.png
    ├── assets/                   # imagens estáticas locais (cel-aberto.png, cel-fechado.png)
    ├── site/
    │   ├── Site.tsx               # composição da landing page pública
    │   └── SiteContentContext.tsx # Context React alimentado pelo Firestore (conteúdo "ao vivo")
    ├── components/
    │   ├── chrome/                # Header, Logo, Cursor customizado, Preloader
    │   ├── motion/                # Reveal, SplitText, ImageReveal, Counter, Magnetic, Parallax
    │   ├── sections/               # Hero, Highlights, About, Services, Brands, Process,
    │   │                           # Pricing, Testimonials, Faq, Contact, Footer, PhoneStage
    │   └── ui/                    # Badge, Button, Icon (primitivas de design system)
    ├── lib/
    │   ├── motion.ts               # setup do GSAP/ScrollTrigger, easing, reducedMotion()
    │   └── useSmoothScroll.ts      # hook do Lenis + scrollToId/lockScroll
    ├── utils/
    │   └── cn.ts                   # helper clsx + tailwind-merge
    └── admin/                      # o "painel adm" — mini SPA de CMS autocontida
        ├── AdminApp.tsx             # shell: decide rota, auth gate, troca de página
        ├── admin.css                # estilos exclusivos do painel (namespace .cm-admin)
        ├── defaults.ts              # DEFAULT_CONTENT — conteúdo padrão/seed (tipo SiteContent)
        ├── types.ts                 # SiteContent, AdminPage e demais tipos
        ├── components/              # Fields (Field/TextInput/Area/Card/OrangeBtn), ImagePicker, Layout
        ├── lib/
        │   ├── auth.tsx               # Firebase Auth (e-mail/senha) + fallback sessionStorage
        │   ├── firebase.ts            # inicialização lazy do app/auth/firestore a partir do .env
        │   ├── content.ts             # leitura/gravação/assinatura do conteúdo (Firestore + localStorage)
        │   └── palette.ts             # extração de cor dominante da logo + sugestão de paleta
        └── pages/
            ├── Dashboard.tsx           # cards de visão geral + atalhos
            ├── Texts.tsx                # edição de todos os textos do SiteContent
            ├── Colors.tsx               # edição de tokens de cor + paleta extraída da logo
            ├── Images.tsx               # edição das imagens (Sobre/Destaques/Serviços/Depoimentos)
            ├── Lists.tsx                # ServicesEditor, TestimonialsEditor, FaqEditor, PlansEditor, ContactEditor
            └── Login.tsx                # tela de login (e-mail/senha)
```

### Fluxo de dados (site público)

```
Firestore (cms/celfix)  --onSnapshot-->  SiteContentContext  -->  Site.tsx / seções
                                                                 (Hero, About, Services, ...)
```

Se o Firebase não estiver configurado, a mesma árvore é alimentada por `localStorage` em vez do Firestore — o restante do fluxo (Context → componentes) não muda.

### Fluxo de dados (painel admin)

```
Login (Firebase Auth ou sessão local)
        │
        ▼
AdminApp → AdminLayout (sidebar/topbar) → página ativa (Texts/Colors/Images/Lists/...)
        │
        ▼
  edição local do estado (rascunho em memória)
        │  clique em "Publicar"
        ▼
content.ts → grava no Firestore (doc cms/celfix) e/ou localStorage
        │
        ▼
Site público recebe a atualização via onSnapshot, em tempo real
```

## Como funciona o CMS (Firestore)

- Todo o conteúdo do site (textos, cores, imagens, listas de serviços/depoimentos/FAQ/planos, dados de contato, rodapé, navegação) é modelado por um único tipo TypeScript, `SiteContent` (definido em [src/admin/types.ts](src/admin/types.ts)), e persistido como **um único documento** no Firestore: `cms/celfix`.
- `src/admin/defaults.ts` define `DEFAULT_CONTENT`, usado como seed inicial e também como fallback de campos ausentes.
- `src/admin/lib/content.ts` centraliza:
  - leitura inicial do conteúdo (Firestore, com fallback para `localStorage`);
  - `subscribeRemoteContent` — inscrição em tempo real (`onSnapshot`) usada pelo site público;
  - gravação/publicação do conteúdo editado no painel.
- **Imagens enviadas pelo painel não vão para o Firebase Storage.** `ImagePicker.tsx` lê o arquivo no navegador, redimensiona via `<canvas>` e converte para uma data URL em base64 (limite de 4MB), que é salva diretamente dentro do documento do Firestore. Isso simplifica a infraestrutura (não precisa de Storage/regras de Storage), mas infla o tamanho do documento — vale monitorar o limite de 1MB por documento do Firestore se muitas imagens grandes forem adicionadas.
- Imagens padrão (quando o admin ainda não subiu nada) apontam para URLs do Pexels, geradas pelo helper `img(id, w, h)` em `defaults.ts`.

## Rotas / navegação

Não há biblioteca de roteamento. A decisão de exibir o site público ou o painel admin acontece em tempo de render, em `isAdminRoute()` ([src/admin/AdminApp.tsx](src/admin/AdminApp.tsx)), que ativa o painel quando a URL atual satisfaz qualquer uma destas condições:

- o caminho termina em `/admin` (ex.: `https://seudominio.com/admin`)
- existe o parâmetro de query `?admin`
- existe o hash `#admin` ou `#/admin`

**Site público** (`src/site/Site.tsx`) — página única com rolagem por âncoras, seções na ordem: Hero → Highlights → About (`#sobre`) → Services (`#servicos`) → Brands → Process → Pricing → Testimonials → Faq → Contact → Footer.

**Painel administrativo** — sem segmentos de URL por página; a navegação interna é controlada por `useState<AdminPage>` em `AdminApp.tsx`. Páginas disponíveis (`AdminPage` em [src/admin/types.ts](src/admin/types.ts)):

| Chave | Página | Arquivo |
| --- | --- | --- |
| `dashboard` | Visão geral e atalhos | `src/admin/pages/Dashboard.tsx` |
| `textos` | Edição de textos | `src/admin/pages/Texts.tsx` |
| `cores` | Paleta de cores | `src/admin/pages/Colors.tsx` |
| `imagens` | Imagens das seções | `src/admin/pages/Images.tsx` |
| `servicos` | Lista de serviços | `src/admin/pages/Lists.tsx` (`ServicesEditor`) |
| `depoimentos` | Depoimentos | `src/admin/pages/Lists.tsx` (`TestimonialsEditor`) |
| `faq` | Perguntas frequentes | `src/admin/pages/Lists.tsx` (`FaqEditor`) |
| `planos` | Planos/preços | `src/admin/pages/Lists.tsx` (`PlansEditor`) |
| `contato` | Dados de contato | `src/admin/pages/Lists.tsx` (`ContactEditor`) |

Quando não autenticado, `AdminApp.tsx` renderiza `Login.tsx` no lugar do shell.

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento do Vite com hot reload |
| `npm run build` | Gera o build de produção em `dist/index.html` (arquivo único) |
| `npm run preview` | Serve localmente o conteúdo de `dist/` para conferência pós-build |

> Não existem scripts de `lint` ou `test` no `package.json` — não há ESLint, Prettier ou test runner configurados neste projeto (ver [Débitos técnicos](#débitos-técnicos--avisos-conhecidos)).

## Autenticação e segurança

- A autenticação do painel usa **Firebase Authentication** com provedor e-mail/senha (`src/admin/lib/auth.tsx`), com mensagens de erro traduzidas para português (`authErrorMessage` em `src/admin/lib/firebase.ts`).
- **Modo fallback sem Firebase**: se as variáveis de ambiente não estiverem definidas, qualquer e-mail + senha com 6+ caracteres é aceito como login "válido", e a sessão fica apenas em `sessionStorage`. Isso é útil para desenvolvimento, mas **é um risco real se o app for publicado em produção sem o `.env` configurado corretamente** — trate a ausência das variáveis Firebase em produção como um bug crítico de segurança, não apenas uma conveniência.
- **A rota `/admin` é acessível por qualquer visitante** — a única proteção é a tela de login em si (proteção puramente client-side). Não há verificação de servidor. A proteção real dos dados fica a cargo das **regras de segurança do Firestore**, que não fazem parte deste repositório e precisam ser configuradas manualmente no console do Firebase (recomendado: permitir escrita em `cms/celfix` somente para usuários autenticados, e leitura pública apenas se necessário para o site funcionar).
- O arquivo `.env` com credenciais reais está corretamente listado no `.gitignore` — nunca faça commit dele. Se as chaves de exemplo já tiverem vazado (por exemplo, em algum commit anterior ou compartilhamento), gere novas credenciais no Firebase Console.

## Build e deploy

Não há nenhuma configuração de deploy específica neste repositório (sem `Dockerfile`, `vercel.json`, `netlify.toml` ou GitHub Actions). O modelo pretendido é: **gerar o build e publicar o arquivo único resultante em qualquer hospedagem estática.**

### 1. Gerar o build

```bash
npm run build
```

Isso produz `dist/index.html` — HTML, CSS e JS totalmente inlinados em um único arquivo (via `vite-plugin-singlefile`). Não há outros arquivos para publicar junto (imagens vêm de URLs externas ou de base64 armazenado no Firestore).

### 2. Publicar

Qualquer uma destas opções funciona, já que o resultado é estático:

- **Hospedagem estática genérica** (Vercel, Netlify, GitHub Pages, Cloudflare Pages, S3 + CloudFront): aponte o diretório de publicação para `dist/` e sirva `index.html`.
- **Firebase Hosting** (combina bem por já usar Firebase Auth/Firestore):
  ```bash
  npm install -g firebase-tools
  firebase login
  firebase init hosting   # public directory: dist
  npm run build
  firebase deploy --only hosting
  ```
- **Embutir em outro site/CMS**: como tudo está em um único arquivo autocontido, o conteúdo de `dist/index.html` pode, em tese, ser hospedado como uma página estática isolada em qualquer servidor web (Apache, Nginx, etc.) sem processo de build no servidor.

### 3. Configurar variáveis de ambiente no ambiente de produção

O Vite injeta as variáveis `VITE_*` **em tempo de build**, não em runtime. Isso significa que o `.env` usado no momento do `npm run build` precisa já conter as credenciais corretas de produção — não é possível trocar as credenciais depois, sem gerar um novo build.

## Solução de problemas

### O painel `/admin` está aceitando qualquer login

O Firebase não está configurado (variáveis `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN` ou `VITE_FIREBASE_PROJECT_ID` ausentes ou inválidas) e o sistema caiu no fallback local. Confira o `.env` (ou as variáveis de ambiente do seu provedor de hospedagem) e refaça o build.

### As alterações publicadas no painel não aparecem no site

1. Verifique se ambos (painel e site) estão apontando para o **mesmo projeto Firebase** (mesmas variáveis de ambiente).
2. Confira, no Firebase Console → Firestore, se o documento `cms/celfix` está sendo atualizado ao clicar em "Publicar".
3. Verifique as regras de segurança do Firestore — se a leitura pública estiver bloqueada, o site não conseguirá assinar (`onSnapshot`) o documento.
4. Abra o console do navegador (F12) em busca de erros de permissão (`FirebaseError: Missing or insufficient permissions`).

### Erro ao subir imagem grande no painel (`Images.tsx` / `ImagePicker.tsx`)

O limite de upload é de 4MB por imagem (após redimensionamento no canvas). Reduza a imagem antes de enviar. Lembre-se também do limite de ~1MB por documento do Firestore — várias imagens grandes acumuladas no mesmo documento `cms/celfix` podem estourar esse limite.

### `npm install` funciona, mas o projeto se comporta de forma diferente entre máquinas

O repositório contém **dois lockfiles simultâneos** (`package-lock.json` e `pnpm-lock.yaml`). Escolha um gerenciador de pacotes para o projeto e apague o lockfile do outro (veja [Débitos técnicos](#débitos-técnicos--avisos-conhecidos)).

### Build não reflete alterações recentes

Como o Vite injeta variáveis `VITE_*` em tempo de build, alterações no `.env` exigem rodar `npm run build` novamente — elas não têm efeito em um `dist/` já gerado.

## Débitos técnicos / avisos conhecidos

Registrados aqui para transparência com quem for dar manutenção neste projeto:

- **`package.json` com nome genérico**: o campo `"name"` ainda é `"react-vite-tailwind"` (nome do template de scaffold), nunca foi renomeado para refletir o projeto real.
- **Dois lockfiles no repositório** (`package-lock.json` e `pnpm-lock.yaml`, mais `pnpm-workspace.yaml`): indica uso alternado de `npm` e `pnpm` durante o desenvolvimento. Recomenda-se escolher um gerenciador e remover o lockfile do outro para evitar builds inconsistentes entre máquinas.
- **Sem lint, sem formatação automática e sem testes**: não há ESLint/Prettier configurados nem qualquer test runner (Vitest, Jest, etc.). A única rede de segurança é o modo `strict` do TypeScript.
- **`backup/PhoneStage.tsx`** na raiz do repositório é uma versão antiga/alternativa do componente `src/components/sections/PhoneStage.tsx` e não é importada por nada — mantido apenas como referência histórica; pode ser removido com segurança se não for mais necessário.
- **Proteção do `/admin` é só client-side** (ver [Autenticação e segurança](#autenticação-e-segurança)) — a segurança de fato depende das regras do Firestore, que precisam ser configuradas fora deste repositório.
- **Uploads de imagem viram base64 no Firestore** em vez de usar o Firebase Storage — simples de operar, mas não escala bem para muitas imagens grandes; migrar para Storage é uma melhoria futura razoável caso o conteúdo cresça.
