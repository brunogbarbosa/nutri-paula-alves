# Paula Alves — Nutricionista em Belém e online

Site institucional de Paula Alves (@nutribypaula), nutricionista em
Belém (PA) e online, CRN7 20637 (informado na bio do Instagram).
Formada pela Universidade Federal do Pará (informado em post do perfil).
Focos do perfil: construir um corpo funcional e se sentir bem de verdade
consigo mesma, com autonomia alimentar e um processo leve e duradouro,
no programa de acompanhamento.

Base: template Editorial Oliva Premium (Next.js App Router, TypeScript,
fontes locais Cormorant Garamond + Instrument Sans), personalizado com
paleta preto de estúdio, marrom café, marfim/creme e terracota (das fotos
dela) e monograma PA. Nav sem sombra/gradiente escuro no hero.

## Contato e pendências

- WhatsApp confirmado pelo link da bio do Instagram
  (https://bit.ly/paulaalvesnutri), que redireciona para
  wa.me/5591981648470: **+55 91 98164-8470**. Todos os CTAs apontam para
  esse número, com mensagens sobre o programa de acompanhamento.
- Pendências antes de divulgar: confirmar endereço/horários do
  atendimento presencial e detalhes do programa de acompanhamento com a
  profissional. Nenhum desses dados foi inventado no site. O CRN7 20637
  veio da bio pública.

## Desenvolvimento

```sh
npm ci
npm run dev
npm run build
npm run typecheck
```

## Deploy (Vercel)

1. Importe este repositório na Vercel (framework Next.js detectado automaticamente).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL`
   com a URL pública final para metadados absolutos.
3. Deploy a partir da branch `main`.
