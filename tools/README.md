# 七个在线演示的回归检查

在本仓库根目录用 Node.js 22 或更高版本运行。测试会打开公开页面，只用脚本内置的虚构内容。下载结果在浏览器会话中读取，不写到项目目录。

    npm install --no-save --package-lock=false playwright-core
    npx playwright-core install chromium
    node tools/check-demos.cjs

可设置环境变量 DEMO_BROWSER 指向现有 Chromium 或 Edge 可执行文件。DEMO_PROXY 可选，填代理服务器地址。单独检查部分项目时，在命令后附上代号，例如下方只检查类案和合同。

    node tools/check-demos.cjs SR

| 代号 | 演示 | 自动检查 |
| --- | --- | --- |
| S | [类案](https://liujunchao-nju.github.io/similar-case-review/) | 第二题只取一个候选的部分命中、排名下载、未知事实暂停评分 |
| H | [调解](https://liujunchao-nju.github.io/heshilao-mediation-assistant/) | 未匹配时重新选择，漏水示例进入补问 |
| C | [引注](https://liujunchao-nju.github.io/cn-legal-citation/) | 标点对照、数字题名保留前导零、跨类型批次与撤销 |
| R | [合同](https://liujunchao-nju.github.io/contract-review-checklist/) | 跨空格匹配、原句选择、处置、基线和导出隐私 |
| G | [鉴定式](https://liujunchao-nju.github.io/gutachten-cn/) | 练习进度、定位命中行、TSV 格式和排除草稿 |
| L | [文书](https://liujunchao-nju.github.io/legal-writing-samples/) | 缺项定位、分文种暂存、下载、要素校验 |
| A | [导航](https://liujunchao-nju.github.io/awesome-legaltech/) | 跨页筛选、空结果、离线标记、跨筛选勾选与导出 |

每个项目各跑 1280 和 390 像素宽度。发现页面异常、横向溢出、非预期请求或交互失败，脚本返回非零退出码。网络波动或站点刚部署也会影响结果。检查只覆盖表内路径，无法判断法律结论、模拟真实设备或检验所有第三方网站。

脚本通过 Playwright 的 [Download 读取接口](https://playwright.dev/docs/api/class-download) 校验实际导出内容。

## 核对主页的测试数字

将四个 Python 项目的可信源码与本仓库并排放置，文件夹名与仓库名保持一致。在装有 pytest 和各项目测试依赖的环境中执行下方命令。它会运行四个测试套件，检查主页表格的分项和总数，遇到失败、跳过或数字不符会返回非零状态。也可以把四个项目共同的父目录作为命令的第一个参数。

    python tools/check-counts.py

计数只覆盖表中的四个项目。类案实验、导航和调解助手另有独立测试。

## 反例回归

[四个实务反例](cases.md)可直接在网页重做。脚本还会检查混合纠纷的分场景提示、中文搜索交集为空时如何放宽条件，以及类案排名未变但报告漏列的情形。
