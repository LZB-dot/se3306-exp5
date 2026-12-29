# 实验五 TypeScript 与 Vitest 练习

把指导书四块练习全部本地落地并跑通的练习项目（不单独提交，服务于期末项目规范）。

## 快速开始

```bash
pnpm install
pnpm test          # 跑 Vitest 用例（8 个）
pnpm typecheck     # vue-tsc 类型检查
pnpm coverage      # 覆盖率报告
pnpm dev           # 本地开发（端口 5175）
pnpm build         # 类型检查 + 构建到 dist/
pnpm preview       # 预览生产包（端口 4173）
```

## 目录结构

```
src/
├─ labs/                 # TS 四个 Lab 与随堂找错
│  ├─ lab1.ts            # 类型基础
│  ├─ lab2.ts            # 数据模型与工具类型
│  ├─ lab3/              # Vue3 组件类型（MovieCard + App）
│  └─ lab4/              # 综合小任务（类型完整观影清单）
├─ components/           # T1/T3 被测组件与测试用例
│  ├─ MovieCard.vue / MovieCard.spec.ts
│  └─ MovieList.vue / MovieList.spec.ts
├─ composables/          # T2 组合式函数与类型契约
│  └─ useMovies.ts / useMovies.spec.ts
├─ api/movies.ts         # T3 被 mock 的接口
├─ types/movie.ts        # 共用 Movie 类型
└─ test/setup.ts         # 每个用例前清空 localStorage
.gitee-go/pipeline.yml   # CI 四阶段门禁配置
练习自查报告.md           # 四块练习结果、找错解析、思考题、期末项目清单
```

## 实测结果

- `pnpm typecheck`：0 错误
- `pnpm test`：3 files / 8 tests 全通过
- `pnpm coverage`：三个被测文件 100% 覆盖，总 83.92%
- `pnpm build`：17 modules，0 错误

详细过程与自查见 [`练习自查报告.md`](./练习自查报告.md)。
