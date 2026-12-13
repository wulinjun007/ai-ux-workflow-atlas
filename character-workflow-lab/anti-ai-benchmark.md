# 本轮去模板化设计：GitHub 研究基准

查询时间：2026-12-13 18:00（北京时间）。GitHub Repositories Search API，`slop in:name,description`；`sort=stars&order=desc&per_page=20`，共 19,977 个命中。原榜：[GitHub 搜索](https://github.com/search?q=slop+in%3Aname%2Cdescription&type=repositories&s=stars&o=desc)。Star 是查询时快照和关注度，不能证明质量。该词覆盖界面、文字、代码和其他含义，原榜保留噪音；前20不是“全球最优”榜。

| # | 仓库 | Stars | 与本任务的关系 |
|---:|---|---:|---|
| 1 | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 125,918 | 设计审阅与优先级；参考具体组件逐项审查 |
| 2 | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | 81,805 | 自包含信息图、区分状态图与流程图；慎用其风格禁令 |
| 3 | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | 69,863 | 浏览器对比与功能保留、无障碍底线 |
| 4 | [p-e-w/heretic](https://github.com/p-e-w/heretic) | 46,955 | 模型参数修改，与网页审美无直接关联 |
| 5 | [hardikpandya/stop-slop](https://github.com/hardikpandya/stop-slop) | 19,615 | 文案节奏与空话检查；不照搬绝对禁词 |
| 6 | [petergyang/no-ai-slop](https://github.com/petergyang/no-ai-slop) | 14,194 | 文案模式检查；保留原意和语气 |
| 7 | [miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop) | 11,320 | 按项目设计方向检查 UI、文案和代码 |
| 8 | [HugoBlox/kit](https://github.com/HugoBlox/kit) | 9,822 | 建站工具；整体框架与静态站不必迁移 |
| 9 | [dmmulroy/anti-slop](https://github.com/dmmulroy/anti-slop) | 6,723 | JS/TS 代码静态规则，不是视觉质量证据 |
| 10 | [peteromallet/desloppify](https://github.com/peteromallet/desloppify) | 4,263 | 代码工程重构工具，非视觉依据 |
| 11 | [naelstrof/maim](https://github.com/naelstrof/maim) | 2,281 | 桌面截屏工具：关键词噪音，不纳入设计参考 |
| 12 | [Tejashmakwana/motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing) | 2,178 | 视频动效方向；静态网站只借动作目的 |
| 13 | [hexiecs/talk-normal](https://github.com/hexiecs/talk-normal) | 1,900 | 文本语气调整；单靠提示词无法证明自然 |
| 14 | [huytieu/COG-second-brain](https://github.com/huytieu/COG-second-brain) | 1,582 | 个人知识库与多代理，适配性有限 |
| 15 | [yetone/kill-ai-slop](https://github.com/yetone/kill-ai-slop) | 1,510 | 视觉和文案问题实例与对照；按实际界面选择 |
| 16 | [ItsssssJack/SlopMonster](https://github.com/ItsssssJack/SlopMonster) | 1,394 | 文字清理流程；效果需要人工检查 |
| 17 | [superdesigndev/superdesign-skill](https://github.com/superdesigndev/superdesign-skill) | 1,141 | 面向编码代理的设计技能；不直接安装执行 |
| 18 | [leejarvis/slop](https://github.com/leejarvis/slop) | 1,127 | 命令行参数解析器：关键词噪音 |
| 19 | [Vinay-Umrethe/heretic](https://github.com/Vinay-Umrethe/heretic) | 1,060 | 模型修改：与本网站视觉无直接关系 |
| 20 | [Yu-369/VibeCurb](https://github.com/Yu-369/VibeCurb) | 1,030 | 工作流审美提示；审美结论需人工复核 |

## 深读与可观察验收

| 参考原件 | 具体可迁移做法 | 对角色商品网站的验收 | 适用边界 |
|---|---|---|---|
| [Impeccable](https://github.com/pbakaus/impeccable) | 优先对具体现有部件做 critique/audit；检查响应、无障碍与性能 | 五次修订每次明确目标、证据、结果；搜索、展开、复制、场景分支都可操作 | 扫描规则只提供线索，不证明“零 AI 味” |
| [Diagram Design](https://github.com/cathrynlavery/diagram-design) | 按真实关系选流程图、状态图、泳道；减少无信息节点 | 正常、超时和退回在图上可看懂状态与返回路径；每张图有可读文本 | 不能把一个项目的禁阴影与密度尺度视作所有场景的规则 |
| [Hallmark](https://github.com/Nutlope/hallmark) | 基于读者任务设计，检查改版前后的功能保留与真实浏览器表现 | 原有文章、20 项、来源、评分、搜索、截图说明和入口保持；桌面和手机检查 | 其“检测痕迹”是启发，不是 AI 来源检测或人类审美证明 |
| [Stop Slop](https://github.com/hardikpandya/stop-slop) | 检查空泛句、机械节奏和信息密度 | 使用明确对象、动作、条件与例子；保留未知、来源和限定词 | 为英文提出的禁词禁句不宜机械套到中文，不能删掉事实或安全边界 |
| [anti-slop](https://github.com/miqdadbadjuber/anti-slop) | 内容过滤不能代替本项目的方向；需明确产品与用户目标 | 用原创角色研发台的材料与任务构建独特的信息层次，逐项检查小屏及焦点 | 不需要安装或执行第三方脚本；方向由本项目确定 |
| [Kill AI Slop](https://github.com/yetone/kill-ai-slop) | 前后案例展示具体表现，并建议扫描后人工复核 | 有目标的删减重复装饰和口号，验证改动前后可读性 | 用审美扫描定位问题，不将命中数或清零作为最终质量证明 |

## 执行与证据原则

- 使用真实业务信息作页面主角；例如角色设定、8 cm 样题、打印与报价证据，不捏造用户反馈或销量。
- 将页面各区区别角色：介绍、可选路径、步骤演示、项目比较、长文；不为去模板而删除可理解的结构。
- 中英文文案遵循真实项目语境；不以“无任何 AI 感”为可证明命题，也不使用 AI 内容检测器作为通过标准。
- 至少留存五次各有目标的实际修改及复测记录。真实读者是否觉得自然、是否顺利完成任务，仍需要读者测试。
- 本轮只阅读公开资料，未安装或运行上述第三方技能及检测器；没有对 20 个项目作独立质量认证。
