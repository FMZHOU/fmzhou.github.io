---
title: Binder 同步事务与线程阻塞
description: 以一次同步调用为例，理解等待、服务执行和回复的边界。
date: 2026-12-27
category: Binder
---

# Binder 同步事务与线程阻塞

> 学习导读：本文强调分析方法，具体函数与调度路径需以目标内核版本为准。

## 一个同步调用有哪些阶段？

```mermaid
sequenceDiagram
  participant C as Client thread
  participant D as Binder driver
  participant S as Server thread
  C->>D: 发起事务
  D->>S: 分发事务
  Note over C: 等待回复
  S->>S: 执行业务逻辑
  S->>D: 回复
  D->>C: 返回结果
```

客户端看到的调用耗时不等于服务端 CPU 执行时间，其中可能包含队列等待、线程唤醒与资源竞争。

## Trace 分析思路

- 对齐调用方与服务端线程的时间线。
- 检查服务端何时开始运行、是否在等待锁或其他 IPC。
- 区分 runnable 与 running，关注调度延迟。
- 对比相同输入下的多个样本与长尾。

## 源码阅读方向

```text
frameworks/native/libs/binder/
drivers/android/binder.c
```

阅读时固定 AOSP 与内核版本，不要用一张抽象时序图代替实际测量。

参考：[Android Binder overview](https://source.android.com/docs/core/architecture/ipc/binder-overview)。
