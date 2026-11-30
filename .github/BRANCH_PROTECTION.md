# Branch Protection Setup - Manual Configuration

Como as ferramentas GitHub MCP não têm suporte direto para branch protection, configure manualmente no GitHub UI:

## Acessar: Settings → Branches → Branch protection rules → Add rule

### Configuração para `master`

| Configuração | Valor | Obrigatório |
|--------------|-------|-------------|
| **Branch name pattern** | `master` | ✅ |
| **Require a pull request before merging** | ✅ Checked | ✅ |
| **Require approvals** | `2` | ✅ |
| **Dismiss stale PR approvals when new commits are pushed** | ✅ Checked | ✅ |
| **Require review from Code Owners** | ✅ Checked | ✅ |
| **Require status checks to pass before merging** | ✅ Checked | ✅ |
| **Status checks required** | `Quality Gates` | ✅ |
| **Require branches to be up to date before merging** | ✅ Checked | ✅ |
| **Require conversation resolution before merging** | ✅ Checked | ✅ |
| **Require signed commits** | ✅ Checked | ⚠️ Opcional |
| **Require linear history** | ✅ Checked | ✅ |
| **Do not allow bypassing the above settings** | ✅ Checked | ✅ |
| **Restrict who can push to matching branches** | ✅ Checked | ✅ |
| **Allow force pushes** | ❌ Unchecked | ✅ |
| **Allow deletions** | ❌ Unchecked | ✅ |

---

## Required Reviewers (Code Owners)

Criar arquivo `.github/CODEOWNERS`:

```
# Global owners
* @EntringerBruno

# Portfolio specific
/src/app/page.tsx @EntringerBruno @DesignerLead
/src/types/portfolio.ts @EntringerBruno @DesignerLead
/.github/pull_request_template.md @EntringerBruno
/.github/QA_CHECKLIST.md @EntringerBruno
```

---

## Status Checks Required

O workflow `Quality Gates` (`.github/workflows/ci.yml`) deve ser configurado como required status check.

---

## Resumo da Esteira Enforçada

Com branch protection ativo:

1. **PR não pode ser mergeado sem**:
   - 2 aprovações (Designer Lead + QA ou CTO)
   - Quality Gates passing (TypeScript + Build + Lint)
   - Branch up to date com master
   - Conversations resolved

2. **Force push bloqueado** na master
3. **Deleção de branch bloqueada**
4. **Linear history** (merge commits apenas via PR)

---

## Configuração Rápida via GitHub CLI (se disponível)

```bash
gh api repos/EntringerBruno/pygu-landing-page/branches/master/protection \
  --method PUT \
  --field required_status_checks='{"strict":true,"contexts":["Quality Gates"]}' \
  --field enforce_admins=true \
  --field required_pull_request_reviews='{"required_approving_review_count":2,"dismiss_stale_reviews":true,"require_code_owner_reviews":true}' \
  --field restrictions=null \
  --field allow_force_pushes=false \
  --field allow_deletions=false \
  --field required_linear_history=true \
  --field required_conversation_resolution=true
```