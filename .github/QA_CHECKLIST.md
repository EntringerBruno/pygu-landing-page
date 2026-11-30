# QA Checklist - Portfolio Project

## Esteira Oficial (5 Gates Obrigatórios)

```mermaid
graph LR
    A[1. Alinhamento: PM + Designer Lead] --> B[2. DEV: Implementa]
    B --> C[3. Designer Lead ✅]
    C --> D[4. DEV ✅]
    D --> E[5. QA Review]
    E -->|Aprova| F[6. CTO Review]
    E -->|Reprova| B
    F -->|Aprova| G[7. Merge + Deploy DEVOPS]
    F -->|Reprova| B
```

**QUALQUER REPROVAÇÃO → volta pra esteira, refaz, não sobe.**
**Nada vai pra QA sem passar por PM + Designer Lead antes. Nada deploya sem os 3 gates (Designer Lead + DEV + QA).**

---

## Gate 5: QA Review (Executar APÓS Designer Lead ✅ + DEV ✅)

### QA Valida DUAS Coisas:
1. ✅ **Mudanças solicitadas OK** - O que foi pedido foi implementado corretamente
2. ✅ **NADA quebrou o que já estava bom** - Regressão visual/funcional zero

---

## Checklist de Regressão (Executar em TODOS os PRs)

### Layout Crítico (Não Quebrar)
| Seção | Critério de Aceite |
|-------|-------------------|
| **Hero** | Headline, subheadline, 2 CTAs funcionando, badges alinhados |
| **Cases** | 5 cards, logos empresas 15% maiores, períodos reais (Jan–Mar 2020, Jun 2021–Jun 2022, Ago 2018–Jul 2019, Mai–Dez 2022, Ago 2022–Jun 2023), hover states |
| **Stack** | Tags NÃO quebram containers - `white-space: nowrap` + `overflow-hidden` + `text-ellipsis` OU `flex-wrap` correto |
| **Processo** | Cards em coluna responsiva, textos não quebram, empresas por fase |
| **Skills** | Badges não quebram caixa circundante, animação scroll funciona |
| **Header** | Logo BE (40x40), navegação, toggle idioma, toggle tema |
| **Footer** | Logo BE (32x32), copyright, 3 links (GitHub: https://github.com/entringerbruno, Email: bru.entringer@gmail.com, Portfolio) |

### Responsividade (Testar 3 breakpoints)
- **Mobile**: 375px - Stack em coluna, Cases em coluna, Processo scroll horizontal
- **Tablet**: 768px - Cases 2 colunas, Skills 2 colunas
- **Desktop**: 1440px - Cases 3 colunas, layout completo

### Zero Tolerance (QUALQUER UM = REPROVAÇÃO)
- ❌ Text overflow em QUALQUER container
- ❌ Tags quebrando caixas (Stack)
- ❌ Badges quebrando caixas (Skills)
- ❌ Cards quebrados (Processo)
- ❌ Logos pequenas (Cases - devem ser 15% maiores)
- ❌ Períodos placeholder `[Periodo]` (devem ser reais)

### Build & Quality Gates
- [ ] `npm run build` - PASS
- [ ] `npx tsc --noEmit` - PASS
- [ ] `npm run lint` - PASS (se configurado)

---

## Deploy Gates (Resumo)

| Gate | Responsável | Critério |
|------|-------------|----------|
| **1. Alinhamento** | PM + Designer Lead | Mudanças só se conforme discutido/acordado |
| **2. Designer Lead ✅** | Designer Lead | Qualidade/design review PRIMEIRO |
| **3. DEV ✅** | DEV | Implementa conforme aprovação acima |
| **4. QA ✅** | QA | Checklist 100% verde (esta lista) |
| **5. CTO ✅** | CTO | Arquitetura + revisão técnica |
| **Deploy** | DEVOPS | Só após TODOS os 5 gates ✅ |

**Deploy FINAL em `bruno-entringer-designer.vercel.app` só quando TUDO consistente.**