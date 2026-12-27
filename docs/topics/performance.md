# Performance

以可观测数据为起点，而不是先假设优化手段。

## 分析工作流

1. 定义用户可感知指标和采样边界。
2. 采集基准 trace，固定设备与场景。
3. 从关键路径识别线程等待、Binder 事务和 CPU 调度瓶颈。
4. 只修改目标环节，采集对照数据。
5. 对比中位数、长尾和回归场景，并注明测试条件。

## 专题

- App startup：冷启动、热启动与首帧。
- Input latency：输入分发、主线程和呈现。
- ANR：线程栈、进程状态、系统服务依赖。
- Scheduling：线程优先级、cgroup 和 CPU 调度。

参考：[Perfetto 官方文档](https://perfetto.dev/docs/)。
