# Android Framework

围绕 SystemServer、应用生命周期、窗口管理与包管理展开源码阅读。

## 文章

- [应用启动：从请求到 ActivityThread](/posts/framework/app-startup)

## 源码地图

| 模块 | 建议入口 | 关注点 |
| --- | --- | --- |
| AMS | ActivityManagerService | 进程、服务、ANR |
| ATMS | ActivityTaskManagerService | Activity 与 Task |
| PKMS | PackageManagerService | 安装、扫描与权限 |
| WMS | WindowManagerService | 窗口层级与可见性 |
| SystemServer | SystemServer.java | 服务启动与依赖 |

## 阅读方法

先明确 AOSP 版本，从 API 入口追到服务端，再记录 Binder 边界、锁、线程和状态机。不要把某台设备的时序直接推广到所有版本。

参考：[AOSP frameworks/base](https://android.googlesource.com/platform/frameworks/base/)。
