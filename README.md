# 刘俊超 · Liu Junchao

南京大学法学院 2025 级本科生，关注法律检索、合同审查与合规。

我在做类案检索时遇到过一个问题。同样的提问，报告里的案例数量有时会变。如果只看最后一页，很难说清问题出在检索还是写报告。现在我把每一步的输入、候选和取舍分开检查。做合同和文书工具时，我也沿用了这个习惯。

**一分钟试验**　[打开类案对照题](https://liujunchao-nju.github.io/similar-case-review/?demo=compare)，把候选从 3 条加到 4 条，再勾选「模拟报告漏列」。前一步多找回一件目标，后一步的检索排名没变，报告却少了一件。两种问题需要回查的地方不同。

*Law undergraduate at Nanjing University. I build tools for Chinese legal research and writing, and test where their results fall short.*

[类案审查](#类案审查) · [调解参考](#调解参考) · [四个离线工具](#四个离线工具) · [法律科技导航](#法律科技导航) · [写作](#写作) · [联系](#联系)

## 类案审查

**重复提问，结果稳定，就能放心吗？**

实习中，我把同一问题反复交给工作流，逐一核对检索结果、复核保留项和报告里的案号。调试后，同一问题能稳定找回相同的一批案例。下一步，我想知道它有没有稳定地漏掉什么。

后来，我用个人版的固定离线索引把 60 道口语题各跑了三次。候选顺序逐题一致，但有 7 道题每次都没在同类前八条里找到预设目标。追到完整排名，5 个目标排在后面，另 2 个和提问没有共同检索词。

上面的互动试验用的是虚构题，能逐条核对排序、入选理由和人为设置的漏列。60 道题只公开匿名汇总，两组数据分开评估。

[读项目复盘](https://github.com/liujunchao-nju/similar-case-review) · [查看匿名对照与局限](https://github.com/liujunchao-nju/similar-case-review/blob/main/docs/evaluation.md)（35 项测试；新增倒排二元索引 BM25、槽位加权 hybrid、NDCG@K 对比评测、`pyproject.toml` 与 4 个 MCP 工具）

## 调解参考

[和事佬调解参考工作台](https://github.com/liujunchao-nju/heshilao-mediation-assistant)是我参加「苏法杯」法律 AI 智能体开发竞赛的作品。打开[在线演示](https://liujunchao-nju.github.io/heshilao-mediation-assistant/)，可以选楼上漏水体验补问，或选租房押金，点开报告的引用核对依据。四个场景都是固定回放。遇到押金、漏水和欠薪混在一起的叙述，页面会分列要核对的问题，供使用者选一个场景单独查看。

## 四个离线工具

[看四个可复现的反例](https://github.com/liujunchao-nju/liujunchao-nju/blob/main/tools/cases.md)，包括一条被否定的合同条款和一份只有标题的起诉状。下方演示请使用虚构或脱敏材料。每一项都可以先在浏览器试用，再用本地源码处理文件。

| 想解决的问题 | 在线试一次 | 代码与主分支测试 |
| --- | --- | --- |
| 改投期刊后，哪些脚注要改？ | [对照两套标点体例](https://liujunchao-nju.github.io/cn-legal-citation/)，导出一批题录 | [cn-legal-citation](https://github.com/liujunchao-nju/cn-legal-citation) · 245 项 |
| 合同第二稿改掉了什么？ | [逐处核对否定句](https://liujunchao-nju.github.io/contract-review-checklist/)，比较同一条款在两稿中的增删 | [contract-review-checklist](https://github.com/liujunchao-nju/contract-review-checklist) · 105 项 |
| 案例分析漏了哪一步？ | [检查顺序和终止声明](https://liujunchao-nju.github.io/gutachten-cn/)，把漏项导成 Anki 问答卡 | [gutachten-cn](https://github.com/liujunchao-nju/gutachten-cn) · 86 项 |
| 文书的标题齐了，内容填完了吗？ | [定位占位符和缺项](https://liujunchao-nju.github.io/legal-writing-samples/)，把结构化草稿交给本地工具生成 Word 文档 | [legal-writing-samples](https://github.com/liujunchao-nju/legal-writing-samples) · 95 项 |

四个仓库共 531 项测试（另类案审查 35 项，合计 566 项），`main` 分支已移除 `PyYAML` 运行时强依赖（预编译单文件 JSON bundle 常驻缓存，零第三方依赖即可运行），提供 Python API、命令行、Word 文件处理、Agent Skill 和合计 28 个 UTF-8 紧凑 MCP 工具（含 Resources / Prompts）。合同、文书与鉴定式三仓共享同一份 **106 条**统一核验法条白名单。具体条款能否适用于手上的案子，还要回到事实和原文。

- **近期工程升级（2026-12-25）**：`cn-legal-citation` 冷加载切 JSON 快 11×、批核 100 条快 6×、修复 14 类 `date_cn` 异常与 `docio` $O(N^2)$ 查找；`contract-review-checklist` 补齐多处命中/否定语境对齐、跨条款一致性检查及无损词级 Track Changes（透传全部 XML 命名空间并写入 `trackRevisions`）；`gutachten-cn` 过滤代码块、修正加粗阻断与互斥区间字数统计并接入 106 条法条核验；`legal-writing-samples` 升级法院级 DOCX（`styles.xml`、页码域「第 X 页 共 Y 页」、原生表格与粗体）及金额分项加总核验。

<details>
<summary>安装已发布版本</summary>

    pip install cn-legal-citation contract-review-checklist gutachten-cn legal-writing-samples

[引注 v0.5.0](https://pypi.org/project/cn-legal-citation/) · [合同 v0.4.0](https://pypi.org/project/contract-review-checklist/) · [鉴定式 v0.5.0](https://pypi.org/project/gutachten-cn/) · [文书 v0.4.0](https://pypi.org/project/legal-writing-samples/)

已发布包与 `main` 分支 2026-12-25 零依赖升级同步（`PyYAML` 已降为可选 `[yaml]`）。

</details>

## 法律科技导航

想找公开检索入口、评测资料或开源工具，可以在[法律科技导航](https://liujunchao-nju.github.io/awesome-legaltech/)里按主题筛选，勾选条目后导出自己的清单。这里保留了[上游项目和我补充的中文资源](https://github.com/liujunchao-nju/awesome-legaltech)，离线能力只标记有明确说明的项目。

[查看七个演示的浏览器测试和主页计数校验](https://github.com/liujunchao-nju/liujunchao-nju/tree/main/tools)。测试在桌面和手机宽度下执行实际操作，包括用同一条虚构合同确认风险位置，检查导出的复核清单是否带出原句。

## 写作

在《新京报评论》《红辣椒评论》等平台发表法律评论文章。

- [喝15斤酒进ICU，免责协议不是免责金牌](https://mp.weixin.qq.com/s/Utw-9FRS3xoznXGlexLV8Q)，新京报快评，2026 年 10 月

## 联系

- 邮箱：[junchao.liu@smail.nju.edu.cn](mailto:junchao.liu@smail.nju.edu.cn)
- 欢迎法务、合规、法律科技与研究方向的交流与实习机会（远程或线下皆可）

---

详见 [DISCLAIMER.md](DISCLAIMER.md)。本主页及所属仓库的内容均为个人学习与研究产物，不构成法律意见。
