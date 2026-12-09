# 刘俊超 · Liu Junchao

南京大学法学院本科生（2025 级）。

专注于**法学方法论工程化**：将《法学引注手册》（第二版）、德国鉴定式案例分析（Gutachten）、三观四步合同审查与规范化法律文书写作拆解为**规则与代码分离、零重依赖、完全离线可复现**的开源工具链。全部四大核心引擎现已统一提供 **Python API / CLI / Word (.docx) 原生通道 / Agent Skill / 零依赖 MCP Server** 五种形态，累计 **478 项自动化回归测试**与 **24 个 Legal MCP 工具**。

*Undergraduate at Nanjing University Law School. Building deterministic, offline-first, YAML-driven open-source tooling and native MCP servers for Chinese legal citation, case analysis, contract redlining, and legal drafting.*

---

## 工程架构闭环：法学方法论工程化

```mermaid
flowchart LR
    A[文献引注与扫描<br/>cn-legal-citation v0.4<br/>69类文献 / BibTeX·Zotero / DOCX脚注] --> B[鉴定式案例推演<br/>gutachten-cn v0.4<br/>20套检视体系 / 顺序·阻断·深度校验]
    B --> C[合同审查与红线<br/>contract-review-checklist v0.3<br/>15类合同 / Track Changes / 版本漂移]
    C --> D[诉讼与非诉文书装配<br/>legal-writing-samples v0.3<br/>15类文书 / A4法院DOCX / 条号白名单]
    E[生态与开放数据导航<br/>awesome-legaltech] -. 索引联动 .-> A
    E -. 索引联动 .-> B
    E -. 索引联动 .-> C
    E -. 索引联动 .-> D
```

---

## 核心项目矩阵

| 项目 | PyPI / 版本 | 覆盖规模与核心能力 | 在线体验（零上传） | 协议与验证 |
| --- | :---: | --- | :---: | --- |
| [cn-legal-citation](https://github.com/liujunchao-nju/cn-legal-citation) | [`v0.4.0`](https://pypi.org/project/cn-legal-citation/) | 《法学引注手册》（第二版）69 类文献与 150 条体例；BibTeX / CSL-JSON（Zotero）/ RIS（知网）导入；同前注与悬空引用解析；正文法条案号扫描；Word 页下脚注斜体写回 | [在线引注工坊](https://liujunchao-nju.github.io/cn-legal-citation/) | MCP（7 工具）/ Skill / 232 测试 |
| [contract-review-checklist](https://github.com/liujunchao-nju/contract-review-checklist) | [`v0.3.0`](https://pypi.org/project/contract-review-checklist/) | 三观四步框架；15 类合同自动识别（`--type auto`）；甲/乙方立场翻转；63 条现行法条白名单；Word 原生批注与 `<w:del>/<w:ins>` Track Changes 修订红线；两版漂移对比与谈判备忘录 | [在线合同速检台](https://liujunchao-nju.github.io/contract-review-checklist/) | MCP（6 工具）/ Skill / 99 测试 |
| [gutachten-cn](https://github.com/liujunchao-nju/gutachten-cn) | [`v0.4.0`](https://pypi.org/project/gutachten-cn/) | 刑法阶层与 7 大具体罪名、民法请求权基础与各论、行政行为合法性审查共 20 套检视体系；Word `Heading 1-6` 还原校验、阶层倒置、递进阻断与论证深度比例分析 | [在线鉴定式工作台](https://liujunchao-nju.github.io/gutachten-cn/) | MCP（5 工具）/ Skill / 70 测试 |
| [legal-writing-samples](https://github.com/liujunchao-nju/legal-writing-samples) | [`v0.3.0`](https://pypi.org/project/legal-writing-samples/) | 15 类诉讼与非诉文书要素模型；15 篇公开案例改写/脱敏范文；结构化文书装配（`lws draft`）与标准 A4 法院排版 `.docx` 零依赖生成；现行条号联合白名单校验 | [在线文书装配台](https://liujunchao-nju.github.io/legal-writing-samples/) | MCP（6 工具）/ Skill / 77 测试 |
| [awesome-legaltech](https://github.com/liujunchao-nju/awesome-legaltech) | 持续维护 | 中国法与全球法律科技全景导航：能力对比矩阵、中文 Legal MCP、开源数据集与评测基准、官方免费权威检索源 | [仓库导航](https://github.com/liujunchao-nju/awesome-legaltech#chinese-legaltech-ecosystem-中文法律科技生态) | CI 巡检 / CC0 |

一行安装全部四套工具链：

```bash
pip install cn-legal-citation contract-review-checklist gutachten-cn legal-writing-samples
```

---

## 统一工程原则

- **确定性优先**：所有规则、法条白名单、检视程式与市场基准均以 YAML 声明，引擎解析不依赖大模型现场发挥，毫秒级内存缓存可回归、可 CI。
- **零第三方重依赖**：四个 Python 引擎均仅依赖 `PyYAML`，Word OOXML（页下脚注、斜体、批注、原生 Track Changes 修订红线、A4 法院公文排版）与 JSON-RPC 2.0 MCP Server 全部以 Python 标准库实现，可完全离线运行。
- **一键接入 AI Agent**：四个仓库均内置 `mcp` 子命令（`python -m cn_legal_citation mcp` / `crc mcp` / `gutachten-cn mcp` / `lws mcp`），可直接在 Claude Desktop、Cursor、Windsurf、Codex 等客户端零配置挂载。

---

## 关注方向

- **法律检索与引注规范**：法规时效核验、引注体例确定性落地与题录生态互通
- **鉴定式案例分析**：刑法三阶层、民法请求权基础与行政合法性审查的结构化推演
- **合同审查与合规**：条款风险识别、原生修订红线交付与法条白名单逐条核验
- **法律文书写作**：起诉状、答辩状、上诉状、再审申请书与法律意见书的要素装配
- **数据合规与 Legal AI**：个人信息处理边界、本地离线法律工具链与 MCP 协议工程

## 写作

在《新京报评论》《红辣椒评论》等平台发表法律评论文章。

- [喝15斤酒进ICU，免责协议不是免责金牌](https://mp.weixin.qq.com/s/Utw-9FRS3xoznXGlexLV8Q)，新京报快评，2026 年 10 月

## 联系

- 邮箱：[251820244@smail.nju.edu.cn](mailto:251820244@smail.nju.edu.cn)
- 欢迎法务、合规、法律科技与研究方向的交流与实习机会（远程或线下皆可）

---

详见 [DISCLAIMER.md](DISCLAIMER.md)。本主页及所属仓库的内容均为个人学习与研究产物，不构成法律意见。
