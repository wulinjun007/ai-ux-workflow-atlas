# GitHub 原榜与研究验收记录

日期：2026-12-13（北京时间）。范围：AI 智能体工作流相关仓库。GitHub Search Repositories API 查询 `agent workflow stars:>100`，排序 `stars` 降序，`per_page=20`；查询时返回 843 个搜索结果。查询入口：[GitHub 原榜](https://github.com/search?q=agent+workflow+stars%3A%3E100&type=repositories&s=stars&o=desc)。数字会随时间变化，平台搜索索引与网页排序也可能变化。这个检索面向通用 Agent，因此不是原创角色或 3D 商品领域的完整目录。

| 排名 | 仓库 | 查询时 Star | 与本任务的关系 |
|---:|---|---:|---|
|1|[Dify](https://github.com/langgenius/dify)|162954|可视工作流候选|
|2|[Claude Code](https://github.com/anthropics/claude-code)|159116|命令行智能体候选|
|3|[Langflow](https://github.com/langflow-ai/langflow)|157246|可视编排候选|
|4|[MinerU](https://github.com/opendatalab/MinerU)|85138|文档解析组件，非完整工作台|
|5|[Ruflo](https://github.com/ruvnet/ruflo)|84206|智能体编排候选|
|6|[Claude Code Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios)|43071|游戏开发角色分工案例，非 3D 商品完整工作台|
|7|[ToolJet](https://github.com/ToolJet/ToolJet)|41386|内部工具构建平台，非专用 Agent 工作台|
|8|[Hypit](https://github.com/hypit-ai/hypit)|33182|搜索命中，任务适配未核验|
|9|[Conductor](https://github.com/conductor-oss/conductor)|32580|通用工作流引擎|
|10|[OpenAI Agents SDK](https://github.com/openai/openai-agents-python)|31189|Agent 代码框架|
|11|[Kestra](https://github.com/kestra-io/kestra)|30497|通用调度工作流|
|12|[Sim](https://github.com/simstudioai/sim)|30312|可视 AI 工作流候选|
|13|[FastGPT](https://github.com/labring/FastGPT)|30195|知识库与可视工作流候选|
|14|[Haystack](https://github.com/deepset-ai/haystack)|27215|AI 管道代码框架|
|15|[awesome-n8n-templates](https://github.com/enescingoz/awesome-n8n-templates)|26806|模板清单，不是可独立运行的平台|
|16|[Activepieces](https://github.com/activepieces/activepieces)|26051|自动化连接与工作流候选|
|17|[LangBot](https://github.com/langbot-app/LangBot)|24207|消息机器人平台|
|18|[Opik](https://github.com/comet-ml/opik)|23610|评估和追踪组件|
|19|[Prime Agent](https://github.com/PrimeIntellect-ai/prime-agent)|23106|智能体研发组件，适配待验证|
|20|[Screenpipe](https://github.com/screenpipe/screenpipe)|22761|屏幕记录/上下文工具，非独立编排工作台|

Star 表示关注而非质量。此表是原始排名，不是最终推荐；能力以仓库当前文档和实际测试为准。

## 本次验收记录

| 要求 | 方法 | 结果 |
|---|---|---|
| 对标与验收表先展示 | 检查聊天记录 | 已展示，未设置小样审批 |
| 查 GitHub 前 20 | 按所列查询和星数排序 | 已取得原榜；各仓库未安装 |
| 关键观点有来源 | 对照一手技术资料、采访和制造商规则 | 见答复；薪资划分无法验证 |
| 统一样题有交付和门槛 | 对照样题说明、检查与恢复清单 | 方案层面完成；未跑端到端 |
| 可读与可取得 | 本记录为 Markdown，答复含完整说明 | 自检通过；真实读者试读未验证 |
| 本地平台、模型、外部服务连通 | 本机运行 Binex 官方 demo、Local Agent Studio 和本地 Ollama | Binex echo 与 trace 通过；Local Agent Studio 两智能体本地样题交接完成，但内容被截断且有审查错误；远程调用、故障恢复、交易未验证 |
| 生产、市场与权利 | 核对物理样品、真实用户和权利文件 | 尚无证据，均待验证 |

新增付费：0 元。Token 实际消耗：未知。用户验收：尚未请求。
