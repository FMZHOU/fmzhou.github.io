# Binder IPC

从接口与 proxy/stub 出发，逐步深入驱动、事务队列与调度。

## 文章

- [同步事务与线程阻塞](/posts/binder/sync-transaction)

## 阅读路线

1. Java Binder 与 AIDL：理解接口与调用方/被调用方。
2. Native libbinder：了解 Parcel、线程状态与服务查找。
3. Kernel Binder driver：查看事务、等待队列及线程唤醒。
4. Perfetto：观察真实调用链，区分等待时间与执行时间。

参考：[Android Binder overview](https://source.android.com/docs/core/architecture/ipc/binder-overview)。
