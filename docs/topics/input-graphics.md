# Input & Graphics

把输入事件、应用主线程、渲染与显示放在同一条时间线上理解。

## 文章

- [从输入到应用窗口](/posts/input/input-path)

## 阅读路线

- EventHub：设备事件的读取和组织。
- InputReader / InputDispatcher：事件转换、目标选择与分发。
- ViewRootImpl：应用侧事件接收、View 树及 traversal。
- Choreographer / RenderThread：帧调度与渲染。
- SurfaceFlinger：图层合成、帧呈现。

参考：[AOSP frameworks/native](https://android.googlesource.com/platform/frameworks/native/)。
