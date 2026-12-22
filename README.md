# 迭代看板
[线上看板](https://wangchenfei528.github.io/ui-auto-inspector/) · [在线调样式](https://wangchenfei528.github.io/ui-auto-inspector/edit.html)

在设置页调整颜色、圆角和字号，点击打开预览链接可分享样式。下载 style.css 后在仓库首页选择 Add file → Upload files，上传同名文件并提交到 main 即可发布。刷新设置页会恢复控件初始值。预览与主页共用本机任务数据，分享链接仅含样式。

修改结构请编辑 index.html，卡片模板和示例数据在 app.js。双击 index.html 可本地查看看板。完整预览可在项目目录运行 python3 -m http.server 8080 --bind 127.0.0.1 并打开 http://127.0.0.1:8080/edit.html 。修改后刷新。推送到 main 后由 GitHub Pages 自动部署。

仅实现看板，其他模块入口为展示。Sketch 更新需手动同步代码。
