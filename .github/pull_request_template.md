<!-- PR Template - Portfolio Project -->
<!-- ESTEIRA OFICIAL OBRIGATÓRIA: Alinhamento → Designer Lead ✅ → DEV ✅ → QA ✅ → CTO ✅ → Merge -->

## 📋 Descrição
<!-- Descreva claramente o que este PR faz -->

## ✅ Tipo de Mudança
- [ ] Bug fix
- [ ] Nova feature
- [ ] Refatoração
- [ ] Atualização de conteúdo/copy
- [ ] Ajuste visual/CSS
- [ ] Configuração/CI
- [ ] Outro: ___________

## 🔗 Issues Relacionadas
<!-- Link para issues relacionadas -->
Closes #

## 🚦 Gates da Esteira (TODOS OBRIGATÓRIOS)
<!-- Preencher conforme avançar na esteira -->

- [ ] **1. Alinhamento** (PM + Designer Lead): Mudanças conforme discutido/acordado
- [ ] **2. Designer Lead ✅**: Qualidade/design review APROVADO
- [ ] **3. DEV ✅**: Implementação conforme aprovação
- [ ] **4. QA ✅**: Checklist de regressão 100% verde
- [ ] **5. CTO ✅**: Arquitetura + revisão técnica APROVADA

## 🧪 Checklist de QA (Gate 4 - OBRIGATÓRIO)
<!-- QA valida: (1) mudanças solicitadas OK, (2) NADA quebrou o que já estava bom -->

### Funcionalidade
- [ ] Mudanças solicitadas implementadas corretamente
- [ ] Build passa (`npm run build`)
- [ ] TypeScript passa (`npx tsc --noEmit`)
- [ ] Lint passa (`npm run lint`)

### Regressão Visual/Funcional (Zero Tolerance)
- [ ] **Hero**: Headline, subheadline, 2 CTAs funcionando, badges alinhados
- [ ] **Cases**: 5 cards, logos empresas 15% maiores, períodos reais (Jan–Mar 2020, Jun 2021–Jun 2022, Ago 2018–Jul 2019, Mai–Dez 2022, Ago 2022–Jun 2023), hover states
- [ ] **Stack**: Tags NÃO quebram containers (`white-space: nowrap` + `overflow-hidden` + `text-ellipsis` OU `flex-wrap` correto)
- [ ] **Processo**: Cards em coluna responsiva, textos não quebram, empresas por fase
- [ ] **Skills**: Badges não quebram caixa circundante, animação scroll funciona
- [ ] **Header**: Logo BE (40x40), navegação, toggle idioma, toggle tema
- [ ] **Footer**: Logo BE (32x32), copyright, 3 links (GitHub: https://github.com/entringerbruno, Email: bru.entringer@gmail.com, Portfolio)
- [ ] **Responsividade**: Mobile (375px), Tablet (768px), Desktop (1440px) - layout consistente, **ZERO text overflow**
- [ ] **Acessibilidade**: Contraste, foco visível, alt texts nas logos

### Cross-browser
- [ ] Chrome
- [ ] Firefox
- [ ] Safari

## 📸 Screenshots/Vídeo (OBRIGATÓRIO para mudanças visuais)
<!-- Anexar screenshots antes/depois ou vídeo demonstrando -->

## ⚠️ Breaking Changes
<!-- Listar se houver -->

## 📝 Notas Adicionais
<!-- Qualquer contexto extra -->

---

## 🚀 Processo de Deploy (OBRIGATÓRIO)
**SÓ APÓS TODOS OS 5 GATES ✅**

1. PR criado → **Alinhamento (PM + Designer Lead)**
2. Designer Lead ✅ → **DEV implementa**
3. DEV ✅ → **QA Review** (checklist 100% verde)
4. QA ✅ + CTO ✅ → **Merge para master** (DEVOPS)
5. DEVOPS → **Deploy automático Vercel** → Verificação produção
6. Deploy FINAL em `bruno-entringer-designer.vercel.app` só quando TUDO consistente

**QUALQUER REPROVAÇÃO EM QUALQUER GATE → volta pra esteira, refaz, não sobe.**
**Nada vai pra QA sem passar por PM + Designer Lead antes. Nada deploya sem os 3 gates (Designer Lead + DEV + QA).**