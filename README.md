# Frizon Barber — Corte de respeito.

Site completo da Frizon Barber: frontend em React + Vite + Tailwind (GSAP, Framer Motion, Lenis) e backend em Node + Express.

## Como rodar

Precisa de Node 18+.

```bash
# Terminal 1: backend (http://localhost:3001)
cd backend
cp .env.example .env
npm install
npm run dev

# Terminal 2: frontend (http://localhost:5173)
cd frontend
cp .env.example .env
npm install
npm run dev
```

O Vite encaminha `/api/*` para o backend. O site também funciona **sem** o backend: os dados vêm de `frontend/src/data` e o agendamento cai para o WhatsApp.

Build de produção: `cd frontend && npm run build` (gera `frontend/dist`).

## Publicar no GitHub Pages

O repositório `pablosantos5487/BarberFrizon` já está configurado para publicar o frontend automaticamente pelo GitHub Actions a cada push na branch `main`.

1. No GitHub, abra **Settings → Pages** e selecione **GitHub Actions** como fonte de publicação.
2. Envie as alterações para `main`; acompanhe o workflow **Deploy to GitHub Pages** na aba **Actions**.
3. Após o primeiro deploy, o site ficará disponível em `https://pablosantos5487.github.io/BarberFrizon/`.

O GitHub Pages hospeda somente o frontend estático. O backend Express incluído neste repositório não é executado pelo Pages; para agendamentos e mensagens pela API, hospede o backend separadamente e configure `VITE_API_URL`. Os links de agendamento pelo WhatsApp continuam disponíveis.

## O que editar (tudo em um lugar)

| O quê | Onde |
|---|---|
| Endereço, telefone, Instagram, horários, menu | `frontend/src/data/site.js` |
| WhatsApp e URL do site | `frontend/.env` (`VITE_WHATSAPP_NUMBER`, `VITE_SITE_URL`) |
| Serviços, preços e durações | `frontend/src/data/services.js` **e** `backend/src/config/catalog.js` (mesmos `id`) |
| Profissionais | `frontend/src/data/professionals.js` e `backend/src/config/catalog.js` |
| Depoimentos | `frontend/src/data/testimonials.js` |
| Textos de valores e versículo | `frontend/src/data/values.js` |
| Fotos | `frontend/public/images/` (lista completa em `images/README.md`) |
| Domínio em SEO | `index.html`, `public/robots.txt`, `public/sitemap.xml` (troque `SEU-DOMINIO.com.br`) |

Tudo que não foi informado aparece como "A informar" / "A definir" / "Sob consulta". Nenhum dado do estabelecimento foi inventado.

## Imagens

O site **não inclui fotos**: cada espaço de imagem mostra um painel escuro com brilho dourado até você colocar o arquivo com o nome certo em `frontend/public/images/` (nada no código muda). A logo oficial está em `images/logo/frizon-logo.png`, recortada em círculo a partir da imagem enviada, sem alterações.

## Direção de design

- **Cores:** preto `#080808`/`#121212`, dourado `#C9A45C`/`#E4C27A`, branco gelo `#F5F4F1`, cinza `#A5A5A5`. Para texto dourado sobre fundo claro usa-se `gold-deep` (`#8A6A2B`), que mantém contraste legível.
- **Tipografia:** Bodoni Moda (títulos, na linha do "FRIZON" da logo) + Jost (texto e interface).
- **Ritmo:** seções escuras e claras se alternam. A passagem **Sobre → Nossa essência** é o momento de assinatura: a seção fica fixa, um corte diagonal de navalha com borda dourada sobe revelando o fundo claro, os quatro pilares trocam um a um em tamanho gigante e uma fenda se abre para o versículo de Colossenses 3:23.
- **Movimento:** GSAP/ScrollTrigger conduz o que depende da rolagem (hero, sobre, essência, galeria); Framer Motion cuida de interações (menu, cards, galeria ampliada, botão de WhatsApp). Com `prefers-reduced-motion` a rolagem suave e todas as animações desligam e a seção Essência vira uma versão estática. Parallax e rotação 3D só rodam em telas ≥ 1024px.

## Agendamento (leia antes de publicar)

- O formulário valida os dados e envia para `POST /api/bookings`.
- **Não existe banco de dados nem agenda de disponibilidade ainda.** Por isso o site pede um *horário desejado* (não mostra horários livres) e a API responde `202` com `persisted: false`. A tela de sucesso orienta a confirmar pelo WhatsApp.
- Para ativar a gravação, implemente `saveBooking` e `saveContact` em `backend/src/services/storage.js` (PostgreSQL, Supabase, MongoDB etc.) retornando `{ stored: true, id }`. Nada mais precisa mudar.
- Sem `VITE_WHATSAPP_NUMBER`, os botões de WhatsApp abrem o app com a mensagem pronta e a pessoa escolhe o contato. Defina o número antes de publicar.

## API

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/health` | Status |
| GET | `/api/services` | Serviços |
| GET | `/api/professionals` | Profissionais |
| GET | `/api/testimonials` | Depoimentos reais (vazio por enquanto) |
| POST | `/api/bookings` | `{ serviceId, professionalId?, date, time, name, phone }` |
| POST | `/api/contacts` | `{ name, phone, email?, message }` |

Erros seguem `{ "error": { "message", "details": [{ "field", "message" }] } }` (422 para validação). O backend tem Helmet, CORS por lista de origens, limite de requisições e corpo máximo de 10 KB. Segredos ficam só em `backend/.env`; o frontend só lê variáveis `VITE_*` públicas.

## Estrutura

```
FRIZON-BARBER/
├── frontend/  (components, sections, hooks, animations, services, data, utils, styles)
└── backend/   (controllers, routes, services, middlewares, config, models, utils)
```
