'use strict';
const byId=id=>document.getElementById(id);
const esc=value=>String(value??'未知').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const scenarios={normal:{steps:['接收任务与边界','生成角色设计方案','人工审核设计','生成与检查 3D 原型','整理打样交接包'],active:4,label:'完成条件',title:'交接包准备好供审阅',description:'每个节点保存输入、输出和版本；通过自动检查的文件仍需人工确认角色品质，之后才能交给供应商评估。',output:'交付：角色设定、模型源文件、检查报告、待确认问题与成本假设。'},timeout:{steps:['接收任务与边界','生成角色设计方案','人工审核设计','3D 原型生成超时','保存状态，等待恢复'],active:3,label:'故障处理',title:'先停在失败节点',description:'记录超时、已完成产物与模型调用信息，保留最近一次检查点。人工确认原因后从失败步骤恢复；如该工具不支持恢复，则从保存输入重新运行。',output:'记录：失败节点、输入版本、日志、已用成本与重试条件。'},return:{steps:['接收任务与边界','生成角色设计方案','人工审核：退回','按意见修改方案','重新审查再建模'],active:2,label:'人工检查点',title:'设计不通过，返回修改',description:'审查者标记轮廓不清、角色不一致或权利来源不明等问题。只退回需要修改的产物，记录原因及版本后重新审查。',output:'记录：退回原因、修改人、前后版本与再次通过条件。'}};
const stageNotes = [
  {title:'写下角色与制作条件',description:'整理角色草图、目标尺寸、计划材质与预算。缺少的条件先留空，避免把猜测写成事实。',output:'留下：角色简述、可使用素材和待确认问题。'},
  {title:'整理角色设定',description:'确定轮廓、正侧背视图和主要配色；保留草稿，方便比较设计变化。',output:'留下：设定图、版本号和修改原因。'},
  {title:'检查设计是否可以进入建模',description:'人工确认三视图是否一致、关键细节能否做成实体，以及参考素材的使用范围。',output:'留下：通过意见或具体退回原因。'},
  {title:'制作并检查 3D 文件',description:'在 Blender 等工具中建立可编辑模型，核对尺寸与网格；薄壁、连接和支撑仍需按实际工艺复查。',output:'留下：源文件、导出文件和检查结果。'},
  {title:'准备供应商询价',description:'整理模型、尺寸、材料、数量和交期，向供应商确认价格、工艺限制与返工条件。',output:'留下：询价资料和尚待确认的项目。'}
];
const scenarioOverrides = {
 timeout: {3:{title:'3D 生成超时',description:'保留本次输入、已完成的文件和错误日志。先确认超时原因，再决定从检查点恢复还是重跑。',output:'记录：失败节点、已用时间和重试条件。'},4:{title:'确认后再继续',description:'如果所用工具不支持恢复，就从最近保存的输入重新执行。是否会重复调用或产生费用要单独检查。',output:'留下：恢复方式、执行结果与人工确认。'}},
 return: {2:{title:'设计未通过，写清原因',description:'例如正侧视图不一致、耳朵过薄或参考素材权利不明。把具体问题标在版本记录中。',output:'留下：退回原因、责任人和再次审核的条件。'},3:{title:'按意见修改设计',description:'回到需要修改的设计文件，保存新版本；不要把尚未确认的方案送入建模。',output:'留下：修改前后文件与对应意见。'},4:{title:'重新审核后再建模',description:'对照上次退回的具体问题复查。全部关键问题解决后，再继续制作 3D 文件。',output:'留下：复核结果与通过的版本。'}}
};
let currentScenario='normal',currentStage=0;
function showScenario(id,stage=0){
 const scenario=scenarios[id];if(!scenario)return;
 currentScenario=id;currentStage=Math.max(0,Math.min(scenario.steps.length-1,stage));
 document.querySelectorAll('[data-scenario]').forEach(b=>{const selected=b.dataset.scenario===id;b.setAttribute('aria-selected',String(selected));b.tabIndex=selected?0:-1});
 byId('flow-steps').innerHTML=scenario.steps.map((step,i)=>`<div class="step ${i===currentStage?(id==='normal'?'active':'warning'):i<currentStage?'done':''}"><span class="step-num">${i+1}</span><span>${esc(step)}</span></div>`).join('')+`<div class="flow-controls"><button type="button" data-flow-step="prev" ${currentStage===0?'disabled':''}>上一步</button><span aria-live="polite">${currentStage+1} / ${scenario.steps.length}</span><button type="button" data-flow-step="next" ${currentStage===scenario.steps.length-1?'disabled':''}>下一步</button></div>`;
 const note=scenarioOverrides[id]?.[currentStage]||stageNotes[currentStage];
 byId('flow-label').textContent=id==='normal'?'正常流程':id==='timeout'?'超时情景':'退回情景';
 byId('flow-title').textContent=note.title;byId('flow-description').textContent=note.description;byId('flow-output').textContent=note.output;
}
document.querySelectorAll('[data-scenario]').forEach(b=>{
 b.addEventListener('click',()=>showScenario(b.dataset.scenario,0));
 b.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const tabs=[...document.querySelectorAll('[data-scenario]')];let i=tabs.indexOf(b);i=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;showScenario(tabs[i].dataset.scenario,0);tabs[i].focus()});
});
byId('flow-steps').addEventListener('click',e=>{const b=e.target.closest('[data-flow-step]');if(!b)return;const direction=b.dataset.flowStep;showScenario(currentScenario,currentStage+(direction==='next'?1:-1));const next=byId('flow-steps').querySelector(`[data-flow-step="${direction}"]:not(:disabled)`)||byId('flow-steps').querySelector('[data-flow-step]:not(:disabled)');next?.focus()});
showScenario('normal',0);
const data=window.RESEARCH_DATA||{};const projects=Array.isArray(data.projects)?data.projects:[];const meta=data.meta||{};
if(meta.search)byId('research-meta').textContent=`检索日期：${meta.date||'未知'}。${meta.search} ${meta.ranking||''} ${meta.scope||''}`;
const categories=[...new Set(projects.map(p=>p.category).filter(Boolean))];categories.forEach(c=>{const option=document.createElement('option');option.value=c;option.textContent=c;byId('category').appendChild(option)});
function score(s,k,max){return `${esc(s?.[k]??'未知')}/${max}`}
function safeURL(url){try{const u=new URL(url);return ['http:','https:'].includes(u.protocol)?u.href:'#'}catch{return '#'}}
function card(p){const steps=Array.isArray(p.diagram_steps)?p.diagram_steps:[];const d=steps.length?steps.map(t=>`<span>${esc(t)}</span>`).join('<i aria-hidden="true">→</i>'):'<span>未知，待核查</span>';const stars=Number.isFinite(p.stars)?p.stars.toLocaleString():'未知';const copy=[p.start_command&&`运行起点：${p.start_command}`,p.trial_instruction||p.prompt].filter(Boolean).join('\n\n');return `<details class="project"><summary><span class="project-rank">${esc(p.rank??'—')}</span><div><div class="project-name">${esc(p.name)}</div><div class="project-desc">${esc(p.description)}</div></div><span class="project-type">${esc(p.category)}</span><span class="project-score">${esc(p.scores?.total??'未知')} / 100</span><span class="project-chevron" aria-hidden="true">＋</span></summary><div class="project-body"><h4>工作机制</h4><p>${esc(p.mechanism)}</p><div class="diagram" aria-label="工作机制步骤">${d}</div><h4>评分 · 初筛判断</h4><p>业务适配 ${score(p.scores,'business',40)}　｜　本地与远程 ${score(p.scores,'local_remote',30)}　｜　追踪与恢复 ${score(p.scores,'trace_recovery',20)}　｜　维护与许可 ${score(p.scores,'maintenance',10)}</p><p>${esc(p.score_reason)}</p><h4>本地与远程数据</h4><p>${esc(p.local_remote_data)}</p><h4>核验状态与限制</h4><p>${esc(p.verification)} ${esc(p.limitations)}</p><p>${esc(p.version)}　｜　许可证：${esc(p.license)}　｜　Stars：${stars}</p><h4>统一样题试跑指令</h4><pre>${esc(copy||'未知')}</pre><button class="copy-project" type="button" data-copy="${encodeURIComponent(copy)}">复制指令</button><h4>项目与证据</h4><p><a href="${esc(safeURL(p.url))}" target="_blank" rel="noopener noreferrer">打开 ${esc(p.name)} 项目 ↗</a>　<a href="${esc(safeURL(p.source_url))}" target="_blank" rel="noopener noreferrer">查看文档或源码 ↗</a>　${esc(p.evidence||'证据待核查')}</p></div></details>`}
function render(){const q=byId('search').value.trim().toLocaleLowerCase();const category=byId('category').value;const sort=byId('sort').value;let list=projects.filter(p=>(category==='all'||p.category===category)&&(!q||[p.name,p.description,p.category,p.mechanism,p.limitations].join(' ').toLocaleLowerCase().includes(q)));if(sort==='stars')list.sort((a,b)=>(b.stars??-1)-(a.stars??-1));else if(sort==='name')list.sort((a,b)=>String(a.name).localeCompare(String(b.name)));else list.sort((a,b)=>(a.rank??999)-(b.rank??999));byId('result-count').textContent=`${list.length} 个项目${projects.length?' / 共 '+projects.length+' 个候选':''}`;byId('projects').innerHTML=list.length?list.map(card).join(''):`<p class="empty">${projects.length?'没有匹配的项目。试试其他关键词或类别。':'暂未载入项目数据，请确认 data.js 与页面位于同一目录。'}</p>`;}
['search','category','sort'].forEach(id=>byId(id).addEventListener(id==='search'?'input':'change',render));render();
async function copyText(s,button){try{await navigator.clipboard.writeText(s);const old=button.textContent;button.textContent='已复制';setTimeout(()=>button.textContent=old,1800)}catch{button.textContent='复制不可用，请手动选择文字'}}
byId('projects').addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(b)copyText(decodeURIComponent(b.dataset.copy),b)});
byId('copy-brief').addEventListener('click',e=>copyText('任务：面向成年人，设计原创桌面角色摆件，目标高度 8 cm。\n输入：原创角色草图与设定、使用场景、预算、材质、工期；未知项明确标注。\n输出：角色设定、可编辑 3D 模型、自动检查记录、供应商询价清单、风险和待验证假设。\n验收：文件可打开；尺寸与基础网格检查可复核；记录修改与来源；供应商报价、实物打样和用户付费意愿列为外部验证，不得假称完成。',e.currentTarget));
