# Fuming's Blog

Android Framework、系统底层与工程实践的个人知识库。

**网站**：[https://fmzhou.github.io](https://fmzhou.github.io)

## 本地运行

安装 Node.js（建议 22 或 24 LTS）后：

```bash
npm install
npm run docs:dev
```

## 写文章

1. 在 `docs/posts/` 对应专题下新增 Markdown。
2. 在文件开头填写 `title`、`description`、`date` 和 `category`。
3. 在 `docs/.vitepress/config.mts` 中添加侧栏链接（首页及归档自动扫描）。
4. 推送至 main，GitHub Actions 会自动构建并发布。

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

部署：GitHub Pages，Source 选择 GitHub Actions。
