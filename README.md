# Smart Grocery

Cardápio do mês e lista de compras que cabem no orçamento da família. Você diz quantas pessoas comem em casa e quanto dá para gastar, e o app calcula o custo de cada refeição e mostra em qual mercado a lista sai mais barata.

![Início](docs/inicio.jpg)

Este repositório é o front-end do redesign que fiz para o produto. As receitas e os preços são de exemplo, não vêm dos mercados.

## O que tem

- Cardápio de quatro semanas, com troca de refeição mostrando a diferença de preço
- Lista por corredor ou por receita, comparada em quatro mercados
- Modo mercado para usar no celular durante a compra
- Receitas com ingredientes, preparo e custo por pessoa
- Assistente que monta uma semana dentro de um limite
- Envio da lista pelo WhatsApp e impressão

![Cardápio](docs/cardapio.jpg)

![Telas no celular](docs/celular.jpg)

## Rodando

```bash
npm install
npm run dev
```

## Sobre o assistente

Não usa IA nesta versão. Ele lê o valor que a pessoa digitou e, em `src/lib/plan.ts`, troca os pratos mais caros pelos mais baratos até a semana caber. Quando não cabe, avisa.

## Organização

```
src/
  pages/        uma tela por arquivo
  components/
  data/         receitas, itens da lista e preços por mercado
  lib/plan.ts   custos, comparação e montagem da semana
  store.tsx     perfil, cardápio e lista (salvos no localStorage)
```

React, TypeScript e Vite.

## Falta fazer

- Gerar a lista a partir das refeições escolhidas (hoje ela é fixa)
- Telas de economia e família do plano Premium
- Preços reais

---

Design e front-end por [Thiago Santos](https://thiago-santos-portfolio.vercel.app/).
