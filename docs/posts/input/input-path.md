---
title: 从输入事件到应用窗口
description: 理解 EventHub、InputReader、InputDispatcher 与应用侧消费的职责。
date: 2026-12-27
category: Input
---

# 从输入事件到应用窗口

> 学习导读：本文描述概念链路；触摸与按键、窗口状态及 Android 版本会影响具体实现。

## 核心环节

```mermaid
flowchart TD
  A[Linux input device] --> B[EventHub]
  B --> C[InputReader]
  C --> D[InputDispatcher]
  D --> E[InputChannel]
  E --> F[应用侧事件接收]
  F --> G[View 事件处理]
```

## 分析延迟时关注什么？

输入分发过程需要区分事件进入系统、被分发到目标窗口、应用处理及后续帧呈现几个阶段。应用主线程繁忙可能延迟事件处理；窗口焦点和触摸目标的选择也会改变分发路径。

## 实用命令

```bash
adb shell dumpsys input
adb shell dumpsys window
adb shell dumpsys activity
```

结合 trace、窗口状态与 ANR 记录交叉验证，不要仅凭队列长度认定卡顿原因。

参考：[Input 官方概览](https://source.android.com/docs/core/interaction/input)。
