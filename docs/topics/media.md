# Media Framework

媒体系统学习地图，关注媒体 API、跨进程调用、编解码和播放管线。

## 阅读路线

| 子模块 | 关注点 |
| --- | --- |
| MediaPlayer | 播放状态机、数据源、缓冲 |
| MediaCodec | 编解码会话与缓冲区生命周期 |
| CCodec / Codec2 | 组件、配置与工作队列 |
| Stagefright | 解析、媒体数据与消息机制 |
| Audio | 音频焦点、路由、AudioFlinger 与策略 |
| DRM | 内容保护会话及边界 |

建议按同一 AOSP 标签获取源码，并结合 logcat、dumpsys 与 Perfetto 做端到端验证。

参考：[AOSP frameworks/av](https://android.googlesource.com/platform/frameworks/av/)。
