# 刘俊超 · Liu Junchao

南京大学法学院 2025 级本科生，关注法律检索、合同审查与合规。

我把学法律时反复要做的判断写成能检查的步骤。比如，一份类案报告为什么选这几件？一份合同换了审查立场，哪些风险要重新看？一条脚注改过之后，还能不能找到原来的出处？

*Law undergraduate at Nanjing University. I build tools for Chinese legal research and writing, and test where their results fall short.*

[类案审查](#类案审查) · [调解参考](#调解参考) · [四个离线工具](#四个离线工具) · [写作](#写作) · [联系](#联系)

## 类案审查

**同一段咨询，为什么一次列出一件案例，另一次列出三件？**

这是我在实习中反复调试过的问题。我沿着报告往回查，把检索、逐案复核和最终展示拆开，分别核对哪些记录进来了，哪些又在写报告时消失了。

后来，我用个人版的固定离线索引把 60 道口语题各跑了三次。候选顺序逐题一致，但有 7 道题每次都没在同类前八条里找到预设目标。追到完整排名，5 个目标排在后面，另 2 个和提问没有共同检索词。

[读项目复盘](https://github.com/liujunchao-nju/similar-case-review) · [动手改一道虚构案例](https://liujunchao-nju.github.io/similar-case-review/) · [查看匿名对照与局限](https://github.com/liujunchao-nju/similar-case-review/blob/main/docs/evaluation.md)

## 调解参考

[和事佬调解参考工作台](https://github.com/liujunchao-nju/heshilao-mediation-assistant)是我参加「苏法杯」法律 AI 智能体开发竞赛的作品。打开[在线演示](https://liujunchao-nju.github.io/heshilao-mediation-assistant/)，可以用预设案例体验补问、阅读调解报告，再点开报告引用的依据核对原文。

## 四个离线工具

四个项目都能离线运行，提供 Python API、命令行、Word 文档处理、Agent Skill 与 MCP 接口。四个项目合计 478 项回归测试、24 个 MCP 工具。类案审查实验单独计数。

| 项目 | PyPI / 版本 | 覆盖规模与核心能力 | 在线体验（零上传） | 接口与测试 |
| --- | :---: | --- | :---: | --- |
| [cn-legal-citation](https://github.com/liujunchao-nju/cn-legal-citation) | [`v0.4.0`](https://pypi.org/project/cn-legal-citation/) | 《法学引注手册》（第二版）69 类文献与 150 条体例，BibTeX / CSL-JSON（Zotero）/ RIS（知网）导入，同前注与悬空引用解析，正文法条案号扫描，Word 页下脚注斜体写回 | [在线引注工坊](https://liujunchao-nju.github.io/cn-legal-citation/) | MCP（7 工具）/ Skill / 232 测试 |
| [contract-review-checklist](https://github.com/liujunchao-nju/contract-review-checklist) | [`v0.3.0`](https://pypi.org/project/contract-review-checklist/) | 三观四步框架，15 类合同自动识别（`--type auto`），甲/乙方立场翻转，63 条现行法条白名单，Word 原生批注与 `<w:del>/<w:ins>` Track Changes 修订红线，两版漂移对比与谈判备忘录 | [在线合同速检台](https://liujunchao-nju.github.io/contract-review-checklist/) | MCP（6 工具）/ Skill / 99 测试 |
| [gutachten-cn](https://github.com/liujunchao-nju/gutachten-cn) | [`v0.4.0`](https://pypi.org/project/gutachten-cn/) | 刑法阶层与 7 大具体罪名、民法请求权基础与各论、行政行为合法性审查共 20 套检视体系，Word `Heading 1-6` 还原校验、阶层倒置、递进阻断与论证深度比例分析 | [在线鉴定式工作台](https://liujunchao-nju.github.io/gutachten-cn/) | MCP（5 工具）/ Skill / 70 测试 |
| [legal-writing-samples](https://github.com/liujunchao-nju/legal-writing-samples) | [`v0.3.0`](https://pypi.org/project/legal-writing-samples/) | 15 类诉讼与非诉文书要素模型，15 篇公开案例改写/脱敏范文，结构化文书装配（`lws draft`）与标准 A4 法院排版 `.docx` 零依赖生成，现行条号联合白名单校验 | [在线文书装配台](https://liujunchao-nju.github.io/legal-writing-samples/) | MCP（6 工具）/ Skill / 77 测试 |

```bash
pip install cn-legal-citation contract-review-checklist gutachten-cn legal-writing-samples
```

四个工具把规则放在 YAML 文件中，Word 文档处理和 MCP 服务用 Python 标准库实现。拿合同审查举例，清单中引用的条号必须能在对应的规则库里找到。测试能拦住找不到出处的编号，具体条款是否适用于手上的案子，仍要回到事实和原文。

我还维护 [awesome-legaltech 中文法律科技导航](https://github.com/liujunchao-nju/awesome-legaltech#chinese-legaltech-ecosystem-中文法律科技生态)，收录法律检索与文书工具、评测资料和官方免费检索入口。

## 写作

在《新京报评论》《红辣椒评论》等平台发表法律评论文章。

- [喝15斤酒进ICU，免责协议不是免责金牌](https://mp.weixin.qq.com/s/Utw-9FRS3xoznXGlexLV8Q)，新京报快评，2026 年 10 月

## 联系

- 邮箱：[junchao.liu@smail.nju.edu.cn](mailto:junchao.liu@smail.nju.edu.cn)
- 欢迎法务、合规、法律科技与研究方向的交流与实习机会（远程或线下皆可）

---

详见 [DISCLAIMER.md](DISCLAIMER.md)。本主页及所属仓库的内容均为个人学习与研究产物，不构成法律意见。
