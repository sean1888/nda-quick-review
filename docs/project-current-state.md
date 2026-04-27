# NDA Quick Review - 项目当前状态

最后更新：2026-04-25

## 1. 这个项目是做什么的

这是一个面向 NDA（保密协议）场景的 AI 审查 SaaS 原型。

当前产品目标是：

- 用户注册/登录
- 上传 NDA 的 PDF 文件
- 后端调用 Anthropic 进行结构化分析
- 前端展示摘要、风险点和签署建议
- 通过单次付费或订阅变现

从现有文案和流程看，目标用户主要是自由职业者、小团队和个体从业者，用于在正式找律师前做快速初筛。

## 2. 目前已经有的功能

当前代码库已经具备以下主流程模块：

- 营销首页（Hero、问题/方案、功能、定价、FAQ、CTA、页脚）
- 认证体系（邮箱密码 + Google/GitHub OAuth）
- 受保护的用户仪表盘
- 受保护的 PDF 上传页
- 分析结果页
- 支付页（Creem + PayPal）
- 法务页面（隐私政策、条款、Cookie 政策）
- API 路由（注册、分析、订阅、认证、支付、Webhook）

## 3. 当前用户主链路

现在代码里的主链路是：

1. 用户访问首页
2. 用户注册或登录
3. 用户上传 NDA PDF
4. 后端进行鉴权、限流、支付/订阅资格检查
5. 后端把 PDF 作为文档输入发送给 Anthropic
6. 返回结果存入数据库
7. 前端跳转到分析结果页展示
8. 用户可按需购买单次分析或订阅

## 4. 技术栈（当前实际使用）

### 前端

- Next.js `16.2.4`（App Router）
- React `19.2.4`
- TypeScript `5`
- Tailwind CSS `4`

### 后端与应用层

- Next.js Route Handlers
- NextAuth v5 beta（鉴权）
- Zod（请求校验）

### 数据库

- Prisma `7.7.0`
- `prisma/schema.prisma` 中定义 PostgreSQL 模型
- `src/lib/prisma.ts` 使用 Neon serverless 适配器

### AI 与外部服务

- Anthropic Messages API（NDA 分析）
- Cloudflare Turnstile（防机器人）
- Resend（邮件）
- Creem（卡支付）
- PayPal（支付）
- Sentry（错误监控辅助）

## 5. 数据模型快照

目前核心 Prisma 模型包括：

- `User`
- `Account`
- `Session`
- `VerificationToken`
- `Subscription`
- `Analysis`
- `Payment`
- `WebhookLog`

说明项目已经按 SaaS 的方式建了核心数据层，不是纯展示型页面。

## 6. 关键实现现状

### NDA 分析链路

- 仅支持 PDF
- 文件大小上限 `5MB`
- 分析提示词写在 `src/app/api/analyze/route.ts`
- 当前模型名是 `claude-sonnet-4-6`
- 结果以字符串存储，结果页再做 JSON 解析

### 权限与计费逻辑

- 分析接口需要登录
- 后端会检查是否有有效订阅或已完成的一次性付款
- 仪表盘文案写了“免费试用/首次分析”
- 但分析接口当前逻辑看起来并没有明确放行“首次免费”这一条，文案与后端规则可能存在不一致

### 支付与回调

- Creem 创建 checkout 并写入 pending 支付记录
- Creem webhook 会更新支付与订阅状态
- PayPal 结算组件已接入
- PayPal webhook 已有框架，但部分流程仍偏原型态

## 7. 当前质量评估

我在当前工作树执行了 `pnpm lint`。

结果：

- 总计 `49` 个问题
- `33` 个 error
- `16` 个 warning

主要问题类型：

- JSX 文本未转义（`react/no-unescaped-entities`）
- 使用了 `<a>` 而不是 `next/link`
- 未使用变量
- `CookieBanner` 里存在 effect 内直接 `setState` 的规则问题
- `Navbar` 使用了原生 `<img>`，未使用 `next/image`

结论：功能链路已成型，但还没到可直接上线的稳定状态。

## 8. 仓库状态说明

当前仓库是脏工作树（dirty worktree）：

- 有大量未跟踪文件
- 有多个已修改文件

这份文档描述的是“当前工作区状态”，不是某个干净发布版本的状态。

## 9. 重要文件入口

- `src/app/page.tsx`：首页组装
- `src/app/upload/page.tsx`：受保护上传页
- `src/app/analyze/[id]/page.tsx`：分析结果页
- `src/app/api/analyze/route.ts`：核心 AI 分析接口
- `src/lib/auth.ts`：鉴权配置
- `src/lib/prisma.ts`：Neon + Prisma 连接
- `prisma/schema.prisma`：数据库模型
- `src/app/payment/page.tsx`：支付入口页
- `src/app/api/creem/webhook/route.ts`：Creem webhook
- `src/app/api/paypal/webhook/route.ts`：PayPal webhook

## 10. 一句话总结

这是一个基于 Next.js 16、React 19、Prisma 和 Anthropic 的 NDA 审查 SaaS 原型，核心业务流已经跑通，但目前仍处于开发迭代阶段，重点待补的是文档同步、规则一致性、lint 清理以及测试与稳定性加固。
