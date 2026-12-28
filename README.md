# Fuming's Blog

Android Framework、系统底层与工程实践的个人知识库。

- **正式网站（main）**：[https://fmzhou.github.io](https://fmzhou.github.io)
- **预览网站（dev）**：[https://fmzhou-blog-preview.pages.dev](https://fmzhou-blog-preview.pages.dev)

## 本地运行

安装 Node.js（建议 22 LTS）后：

```bash
npm install
npm run docs:dev
```

## 写文章

1. 在 `docs/posts/` 对应专题下新增 Markdown。
2. 在文件开头填写 `title`、`description`、`date` 和 `category`。
3. 在 `docs/.vitepress/config.mts` 中添加侧栏链接（首页及归档自动扫描）。
4. 提交到 `dev`（较大改动先创建 `feature/*` 或 `fix/*` 分支，再 PR 到 `dev`）。
5. 等待 Blog CI 和 Cloudflare Pages 预览部署成功，核对页面。
6. 创建 `dev → main` Pull Request，检查通过后合并，GitHub Pages 自动发布正式站。

文章 frontmatter 示例：

```yaml
---
title: Binder 驱动学习笔记
description: 从 transaction 到线程唤醒的关键路径
date: 2026-12-27
category: Binder
---
```

Mermaid 用 `mermaid` 围栏代码块；其他代码块支持语法高亮。初始内容为学习导读和示例笔记，非已发表的个人项目成果。

## 构建

```bash
npm run docs:build
npm run docs:preview
```

## 发布与预览

- `.github/workflows/ci.yml`：检查 dev、feature/*、fix/* 和目标为 dev/main 的 PR，保存构建产物 7 天。
- `.github/workflows/deploy.yml`：仅 main 发布 GitHub Pages，Source 选择 GitHub Actions。
- Cloudflare Pages 项目 `fmzhou-blog-preview`：仅 dev 自动部署，构建输出 `docs/.vitepress/dist`，Node.js 22。预览站公开可访问，请不要提交敏感数据。
