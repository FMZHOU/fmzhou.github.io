---
title: 应用启动：从请求到 ActivityThread
description: 认识启动请求、进程孵化和应用绑定之间的关系。
date: 2026-12-27
category: Framework
---

# 应用启动：从请求到 ActivityThread

> 学习导读：这是简化的源码阅读示例，不代表特定 Android 版本的完整调用栈。

## 先区分两段链路

Activity 启动与应用进程创建是两个相关但不同的问题。进程已经存在时，系统可以向现有应用进程调度组件；进程不存在时，需要先准备运行环境。

## 概念时序图

```mermaid
sequenceDiagram
  participant A as 调用方
  participant S as SystemServer
  participant Z as Zygote
  participant P as 新应用进程
  A->>S: 请求启动 Activity
  S->>Z: 请求创建应用进程
  Z->>P: fork 并初始化
  P->>S: attachApplication
  S->>P: bindApplication
  S->>P: 调度 Activity 启动
```

## 推荐源码入口

```text
frameworks/base/services/core/java/com/android/server/wm/
frameworks/base/services/core/java/com/android/server/am/
frameworks/base/core/java/android/app/ActivityThread.java
frameworks/base/core/java/com/android/internal/os/
```

## 如何验证

采集一次冷启动 trace，识别启动请求、进程创建、应用主线程初始化和首帧相关事件。分别记录耗时，不要直接把总启动耗时归因于 Zygote。

参考：[AOSP frameworks/base](https://android.googlesource.com/platform/frameworks/base/)。
