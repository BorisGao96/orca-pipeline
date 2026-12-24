import { DEFAULT_SCENARIO } from './types'
import type { Language } from './i18n'

export const SCENARIO_TEMPLATES: Record<string, string> = {
  'implement-review': `name: implement-review
objective: Реализовать изменение и независимо проверить результат
steps:
  - id: implement
    title: Реализация
    spec: Внести требуемое изменение и выполнить проверки
    agent: codex
    fallback: [opencode, kimi]
    reviewAgent: claude
    acceptance: [pnpm test]
`,
  'bugfix-regression': `name: bugfix-regression
objective: Исправить ошибку и закрепить её регрессионным тестом
steps:
  - id: reproduce
    title: Воспроизведение
    spec: Добавить минимальный failing regression test
    agent: codex
    acceptance: [pnpm test]
  - id: fix
    title: Исправление
    needs: [reproduce]
    spec: Исправить причину ошибки, не меняя тест на более слабый
    agent: codex
    fallback: [opencode, kimi]
    reviewAgent: claude
    acceptance: [pnpm test]
`,
  'research-design': `name: research-design
objective: Исследовать задачу, согласовать дизайн и реализовать его
steps:
  - id: research
    title: Исследование
    spec: Изучить код и сформулировать варианты решения с trade-offs
    agent: kimi
    acceptance: [git status]
  - id: implement
    title: Реализация по дизайну
    needs: [research]
    spec: Реализовать выбранный вариант и проверить результат
    agent: codex
    fallback: [opencode, kimi]
    reviewAgent: claude
    acceptance: [pnpm test]
`
}

const chineseTemplates: Record<string, string> = {
  "implement-review": "name: implement-review\nobjective: 实现变更并独立审查结果\nsteps:\n  - id: implement\n    title: 实现\n    spec: 实现所需变更并运行检查\n    agent: codex\n    fallback: [opencode, kimi]\n    reviewAgent: claude\n    acceptance: [pnpm test]\n",
  "bugfix-regression": "name: bugfix-regression\nobjective: 修复缺陷并添加回归测试\nsteps:\n  - id: reproduce\n    title: 复现缺陷\n    spec: 添加最小化的失败回归测试\n    agent: codex\n    acceptance: [pnpm test]\n  - id: fix\n    title: 修复\n    needs: [reproduce]\n    spec: 修复根本原因并保留回归测试\n    agent: codex\n    fallback: [opencode, kimi]\n    reviewAgent: claude\n    acceptance: [pnpm test]\n",
  "research-design": "name: research-design\nobjective: 调研问题、确定设计并实现\nsteps:\n  - id: research\n    title: 调研\n    spec: 阅读代码并比较不同方案及其权衡\n    agent: kimi\n    acceptance: [git status]\n  - id: implement\n    title: 按设计实现\n    needs: [research]\n    spec: 实现选定方案并验证结果\n    agent: codex\n    fallback: [opencode, kimi]\n    reviewAgent: claude\n    acceptance: [pnpm test]\n",
}

const englishTemplates: Record<string, string> = {
  'implement-review': `name: implement-review
objective: Implement the change and independently review the result
steps:
  - id: implement
    title: Implementation
    spec: Implement the requested change and run the checks
    agent: codex
    fallback: [opencode, kimi]
    reviewAgent: claude
    acceptance: [pnpm test]
`,
  'bugfix-regression': `name: bugfix-regression
objective: Fix a bug and cover it with a regression test
steps:
  - id: reproduce
    title: Reproduce the bug
    spec: Add a minimal failing regression test
    agent: codex
    acceptance: [pnpm test]
  - id: fix
    title: Fix
    needs: [reproduce]
    spec: Fix the underlying issue and retain the regression test
    agent: codex
    fallback: [opencode, kimi]
    reviewAgent: claude
    acceptance: [pnpm test]
`,
  'research-design': `name: research-design
objective: Research the problem, agree on a design and implement it
steps:
  - id: research
    title: Research
    spec: Inspect the code and compare alternatives and trade-offs
    agent: kimi
    acceptance: [git status]
  - id: implement
    title: Implement the design
    needs: [research]
    spec: Implement the selected design and verify the result
    agent: codex
    fallback: [opencode, kimi]
    reviewAgent: claude
    acceptance: [pnpm test]
`
}

const englishDefault = `name: demo-pipeline
objective: Make a small change and independently verify the result
steps:
  - id: implement
    title: Implementation
    spec: |
      Describe the task, its scope and the expected result.
    agent: codex
    fallback: [claude, kimi]
    placement:
      host: local
      worktree: current
    acceptance:
      - "pnpm test"
  - id: review
    title: Independent review
    needs: [implement]
    spec: |
      Review the preceding result, run the checks and report any issues.
    agent: claude
    placement:
      host: local
      worktree: current
    acceptance:
      - "pnpm test"
`

const chineseDefault = "name: demo-pipeline\nobjective: 完成一项小型变更并独立验证结果\nsteps:\n  - id: implement\n    title: 实现\n    spec: |\n      描述任务、范围和预期结果。\n    agent: codex\n    fallback: [claude, kimi]\n    placement:\n      host: local\n      worktree: current\n    acceptance:\n      - \"pnpm test\"\n  - id: review\n    title: 独立审查\n    needs: [implement]\n    spec: |\n      审查前一步的结果，运行检查并报告问题。\n    agent: claude\n    placement:\n      host: local\n      worktree: current\n    acceptance:\n      - \"pnpm test\"\n"

export const defaultScenario = (language: Language) => language === 'ru' ? DEFAULT_SCENARIO : language === 'zh-CN' ? chineseDefault : englishDefault
export const scenarioTemplate = (id: string, language: Language) => (language === 'ru' ? SCENARIO_TEMPLATES : language === 'zh-CN' ? chineseTemplates : englishTemplates)[id]
