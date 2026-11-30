# Guia de Contribuição - Portfolio Bruno Entringer

## 🚫 REGRA DE OURO
**NENHUM commit direto na master. TODO PR passa pela ESTEIRA OFICIAL antes de merge.**

---

## Fluxo Obrigatório (Esteira Oficial)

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
    G --> H[Produção Vercel]
```

### Gates Obrigatórios (ALL MUST PASS)
| Gate | Responsável | Critério |
|------|-------------|----------|
| **1. Alinhamento** | PM + Designer Lead | Mudanças só se conforme discutido/acordado |
| **2. Designer Lead ✅** | Designer Lead | Qualidade/design review PRIMEIRO |
| **3. DEV ✅** | DEV | Implementa conforme aprovação acima |
| **4. QA ✅** | QA | Avalia SÓ depois de PM + Designer Lead + DEV ok |
| **5. CTO ✅** | CTO | Arquitetura + branch protection enforcement |

**QUALQUER REPROVAÇÃO → volta pra esteira, refaz, não sobe.**
**Nada vai pra QA sem passar por PM + Designer Lead antes. Nada deploya sem os 3 gates (Designer Lead + DEV + QA).**

---

## Branch Naming
| Tipo | Prefixo | Exemplo |
|------|---------|---------|
| Feature | `feature/` | `feature/cases-logo-size` |
| Bug fix | `fix/` | `fix/stack-tags-overflow` |
| Refatoração | `refactor/` | `refactor/process-cards-responsive` |
| Conteúdo | `content/` | `content/hero-copy-update` |
| Config | `chore/` | `chore/update-dependencies` |

---

## Commit Message Convention
```
<type>(<scope>): <descrição curta>

[corpo opcional]

[rodapé opcional]
```

### Types
- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `refactor`: Refatoração sem mudança de comportamento
- `style`: Formatação, CSS, sem lógica
- `content`: Mudança de copy/textos
- `chore`: Build, deps, config, docs
- `perf`: Performance

### Exemplos
```
fix(cases): aumentar logos empresas 15% + períodos reais LinkedIn
feat(stack): tags com white-space nowrap para não quebrar containers
refactor(process): cards em coluna responsiva + textos não quebram
content(hero): atualizar subheadline conforme Copy Editor
chore(qa): adicionar PR template + QA checklist obrigatório
```

---

## PR Requirements
1. **Template preenchido** (`.github/pull_request_template.md`)
2. **QA Checklist 100% verde** (`.github/QA_CHECKLIST.md`)
3. **Screenshots/vídeo** para mudanças visuais
4. **Build passa**: `npm run build` + `npx tsc --noEmit`
5. **Descrição clara** do que mudou e por quê

---

## QA Gate (Não Negociável)
O QA valida **DUAS** coisas:
1. ✅ Mudanças solicitadas implementadas corretamente
2. ✅ **NADA quebrou** o que já estava bom (regressão visual/funcional)

**Se QA reprova → volta pro dev, não sobe.**

---

## CTO Gate (Não Negociável)
CTO revisa:
- Arquitetura e decisões técnicas
- Consistência com design system
- Performance e acessibilidade
- Código limpo e manutenível

**Se CTO reprova → volta pro dev, não sobe.**

---

## Deploy
**SÓ DEPOIS de QA ✅ + CTO ✅**
- DEVOPS faz merge na master
- Vercel build automático
- Verificação em produção
- Deploy FINAL em `bruno-entringer-designer.vercel.app` só quando TUDO consistente

---

## Contacts
- **QA**: @QA (review obrigatório)
- **CTO**: @CTO (aprovação técnica obrigatória)
- **DEVOPS**: @DEVOPS (deploy autorizado)
- **Luci**: @Luci (product owner / aprovação final)