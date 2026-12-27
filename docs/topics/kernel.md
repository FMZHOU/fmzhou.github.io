# Kernel & Boot

通过 userspace 与 kernel 的边界理解 Android 系统运行机制。

## 阅读路线

- Bootloader → init → Zygote → SystemServer。
- 进程、线程与虚拟内存。
- Binder 驱动与跨进程对象生命周期。
- Linux scheduler、cgroup、uclamp 与设备调度策略。
- 压力指标、内存回收与 I/O。

不同芯片、内核版本和 Android 分支的实现存在差异，源码分析应明确版本与配置。

参考：[Android kernel overview](https://source.android.com/docs/core/architecture/kernel)。
