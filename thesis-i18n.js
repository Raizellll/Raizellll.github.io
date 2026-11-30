(function () {
  var root = document.documentElement;
  var langToggle = document.getElementById('lang-toggle');
  var nodes = document.querySelectorAll('[data-i18n]');
  var originals = [];

  nodes.forEach(function (el) {
    var key = el.getAttribute('data-i18n');
    var isSvg = typeof SVGElement !== 'undefined' && el instanceof SVGElement;
    originals.push({
      el: el,
      key: key,
      isSvg: isSvg,
      value: isSvg ? el.textContent : el.innerHTML
    });
  });

  var zh = {
    'nav.overview': '概览',
    'nav.pipeline': '因果流程',
    'nav.geometry': '子空间几何',
    'nav.results': '核心结果',
    'nav.boundaries': '边界与局限',
    'nav.cv': '简历 (PDF)',
    'drawer.back': '&larr; 返回个人主页',
    'drawer.overview': '概览',
    'drawer.method': '因果流程与公式',
    'drawer.geometry': '子空间几何',
    'drawer.results': '核心实验结果',
    'drawer.boundaries': '边界与局限',
    'hero.back': '返回个人主页',
    'hero.eyebrow': '本科毕业论文导览 · 复旦大学（2026）',
    'hero.title': 'Evidence-to-Symbol Adjudicators：大模型选择题行为的组件与方向因果机理',
    'hero.meta': '<strong>徐一冉</strong> · 复旦大学 Alex Reasoning Group · 指导教师：<strong>曹艺馨 教授</strong> · 2025.09 – 2026.05<br>评估模型：<code>Qwen2.5-7B-Instruct</code> 与 <code>Qwen2.5-14B-Instruct</code> · 基准测试：MMLU、ARC、OpenBookQA、CommonsenseQA、MMLU-Pro',
    'hero.rqLabel': '核心研究问题',
    'hero.rqText': '在受限选择题场景下，大语言模型中后层是否存在可定位的 Transformer 输出组件，负责把分散的内部语义证据压缩成离散候选符号（<code>A/B/C/D</code>）？我们能否在<strong>组件级</strong>和<strong>残差方向级</strong>上给出因果证据，同时不过度夸大为“事实知识库”？',
    'hero.m1Label': '6 个核心设定中随机组超越 top-8 的次数',
    'hero.m2Label': 'V<sub>ans</sub> 子空间投影即可恢复的 L24 attn_out 消融降幅',
    'hero.m3Label': '逐样本中介效应相关性（95% CI [0.790, 0.866]）',
    'hero.m4Label': '7B 与 14B 在 5 个测试基准上的效应恢复比例',
    'fig1.title': '概念机理：裁决组件如何在残差流（Residual Stream）中发挥作用',
    'fig1.tag': '架构示意',
    'fig1.s1.kicker': '1. 输入提示',
    'fig1.s1.title': '选择题查询 x',
    'fig1.s1.l1': '题干与',
    'fig1.s1.l2': '选项 A / B / C / D',
    'fig1.s1.pill': '末位 token 残差流',
    'fig1.s2.kicker': '2. 前中层计算',
    'fig1.s2.title': '语义证据形成',
    'fig1.s2.l1': '前/中层形成分散的',
    'fig1.s2.l2': '连续高维语义线索',
    'fig1.s3.kicker': '3. 裁决组件 (ADJUDICATORS)',
    'fig1.s3.title': '筛选出的 Top-k 组件组',
    'fig1.s3.sub': '中后层 attn_out 与 mlp_out 输出',
    'fig1.s3.ex': '如 L24 attn_out · L26/27 mlp_out',
    'fig1.s3.abl': 'Mean ablation: h_u(x) ← μ_u',
    'fig1.s4.kicker': '4. 输出读出',
    'fig1.s4.title': '答案符号子空间',
    'fig1.s4.l1': '将语义证据投影至',
    'fig1.s4.pill': '选项 Margin F(x)',
    'fig1.claim.title': '本文证实的机理（CLAIMED）',
    'fig1.claim.b1': '• 将候选语义证据定向压缩到答案标签方向',
    'fig1.claim.b2': '• 仅消融子空间即可复现 L24 47.5% 效应 (r = 0.833)',
    'fig1.scope.title': '明确划定的边界（NOT CLAIMED）',
    'fig1.scope.b1': '• 不是事实知识存储器，也不是开放式知识检索',
    'fig1.scope.b2': '• 不是固定字母偏置路由，也不等于完整上游电路',
    'fig1.caption': '<strong>Figure 1.</strong> Evidence-to-Symbol Adjudicator（证据到符号裁决器）核心假设：中后层残差输出组件通过把上游语义证据投影到候选答案反嵌入子空间 <i>V</i><sub>ans</sub> 来主导选择优势，同时严格区分于事实存储或固定字母捷径。',
    'jump.1': '01 · 发现—验证流程',
    'jump.2': '02 · 子空间投影',
    'jump.3': '03 · 跨尺度实验结果',
    'jump.4': '04 · 对照与结论边界',
    's1.index': '01 / 研究方法',
    's1.title': '发现—验证式（Discovery-then-Validation）因果定位流程',
    's1.note': '候选组件在验证前冻结，杜绝在测试集上挑组件',
    'term.c1.label': '干预单元 · “组件（Component）”到底是什么？',
    'term.c1.text': '按 Transformer Circuits 的残差流分解（<i>r</i><sub><i>l</i></sub> = <i>r</i><sub><i>l</i>&minus;1</sub> + <i>a</i><sub><i>l</i></sub> + <i>m</i><sub><i>l</i></sub>），每个组件 <i>u</i> = (<i>l</i>, <i>c</i>)（<i>c</i> &isin; {<code>attn_out</code>, <code>mlp_out</code>}）指的是末位决策 token 处子层向残差流写入的<strong>加性输出激活更新（sublayer additive residual-stream update）</strong> <i>h</i><sub><i>u</i></sub>(<i>x</i>) &isin; &Ropf;<sup><i>d</i></sup>，而非模型权重或整条累积隐状态 <i>r</i><sub><i>l</i></sub>(<i>x</i>)。',
    'term.c2.label': '功能命名 · “Evidence-to-Symbol Adjudicators”的主流定义',
    'term.c2.text': '用主流可解释性术语定义，即中后层的一小组稀疏子层作为<strong>读出对齐的因果中介（readout-aligned causal mediators）</strong>：它们把上游语义证据写入低秩答案标签反嵌入子空间 <i>V</i><sub>ans</sub> = span(<i>W</i><sub>U</sub>[A,B,C,D])，区别于事实知识存储或完整电路（circuit）。',
    'fig2.title': '7 步防事后选择偏差（Post-Selection Bias）实验设计',
    'fig2.tag': '实验流程',
    'fig2.p1': '第一阶段 · 发现与冻结（SELECT & FREEZE）',
    'fig2.p2': '第二阶段 · 留出验证、方向几何与边界检验',
    'fig2.frozen': '冻结 TOP-k',
    'fig2.st1.t1': '发现集',
    'fig2.st1.t2': 'Discovery',
    'fig2.st1.l1': '知识 vs 数学',
    'fig2.st1.l2': 'MCQ 对比',
    'fig2.st2.t1': '逐组件',
    'fig2.st2.t2': '扫描定位',
    'fig2.st2.l1': 'Mean ablation',
    'fig2.st2.l2': 'attn & mlp',
    'fig2.st3.t1': '冻结',
    'fig2.st3.t2': 'Top-k 名单',
    'fig2.st3.l1': '按知识选择性',
    'fig2.st3.l2': '排序锁定',
    'fig2.st4.t1': '留出基准',
    'fig2.st4.t2': '跨任务验证',
    'fig2.st4.l1': '5 个任务族',
    'fig2.st4.l2': '7B 与 14B',
    'fig2.st5.t1': '随机对照',
    'fig2.st5.t2': '统计检验',
    'fig2.st5.l1': '100× 同规模组',
    'fig2.st5.l2': '+ Bootstrap CI',
    'fig2.st6.t1': '方向级',
    'fig2.st6.t2': '正交消融',
    'fig2.st6.l1': 'h − QQᵀh',
    'fig2.st6.l2': 'V_ans vs 随机',
    'fig2.st7.t1': '伪影控制',
    'fig2.st7.t2': '边界检验',
    'fig2.st7.l1': 'TNEWS / Cloze',
    'fig2.st7.l2': '强制标签检验',
    'fig2.caption': '<strong>Figure 2.</strong> 严格隔离组件发现（Phase I）与效应验证（Phase II）：同一个冻结后的 <code>top-8</code> 组件组贯穿所有留出测试、随机对照、方向消融与边界检验；且 <code>Qwen2.5-7B</code> 与 <code>14B</code> 各自独立发现组件，绝不复用对方的排名。',
    'math1.step': '指标 · 行为读出',
    'math1.title': 'Logit Margin 与消融降幅',
    'math1.note': '衡量正确选项 <i>y</i> 相比干扰项的 logit 领先幅度；同一字母的不同分词写法（<code>"A"</code>、<code>" A"</code>、<code>"A."</code>）通过 LogSumExp 聚合计算。',
    'math2.step': '干预 · 组件筛选',
    'math2.title': '均值消融（Mean Ablation）与选择性',
    'math2.note': '用参考集均值替换组件输出（比直接置零更稳妥，可保留基线激活尺度），再按知识题相对数学题的降幅排序，并与同规模随机组、<code>Math-top8</code>、恢复率及伪影控制做对照。',
    'math3.step': '几何 · 效应恢复',
    'math3.title': '子空间正交投影与恢复比例',
    'math3.note': '<i>Q</i> 为答案标签反嵌入子空间 <i>V</i><sub>ans</sub> 的标准正交基；<i>RecFrac</i> 衡量全池消融后仅恢复该 <code>top-8</code> 组件组所能救回的 margin 比例。',
    's2.index': '02 / 子空间几何',
    's2.title': '<code>L24 attn_out</code> 的方向级正交消融',
    's2.note': '锁定关键裁决组件内部的线性几何载体',
    'fig3.title': '答案子空间 <i>V</i><sub>ans</sub> 的正交移除',
    'fig3.tag': '线性代数视角',
    'fig3.planeSub': '标准正交基 Q',
    'fig3.removed': '已移除：QQᵀh(x)',
    'fig3.orig': 'h(x) (L24 attn_out)',
    'fig3.rem': "h'(x) = h(x) − QQᵀh(x)",
    'fig3.keep1': '完整保留其余',
    'fig3.keep2': '正交语义信息',
    'fig3.b1': '移除 V_ans：降幅 −1.636 (47.5%) · r = 0.833',
    'fig3.b2': '随机词表子空间对照：−0.009 / 0.003 (~0%)',
    'fig3.caption': '<strong>Figure 3.</strong> 仅抹除组件输出向量沿着候选答案方向（<i>QQ</i><sup>T</sup><i>h</i>）的投影分量，其余正交语义原封不动——证明模型选择优势的改变直接源自答案符号几何方向，而非向量范数缩水的副产物。',
    'dec.title': 'Qwen2.5-7B <code>L24 attn_out</code> 效应拆解',
    'dec.meta': '不同子空间 vs. 匹配随机对照下的平均 logit margin 降幅',
    'dec.copy': '仅抹除 4 维答案标签子空间，就能复现完整组件均值消融近一半的掉分效果；而错误答案方向弱得多，随机词表子空间几乎毫无影响。',
    'dec.n1': '完整组件均值消融（Full Mean Ablation）',
    'dec.s1': '完全破坏整个 <code>L24 attn_out</code> 输出时的降幅上限基准',
    'dec.n2': '答案标签子空间（A/B/C/D）',
    'dec.s2': '与完整消融的逐样本中介相关性：Pearson <i>r</i> = 0.833，Spearman <i>&rho;</i> = 0.785',
    'dec.n3': '正确选项对比方向（Gold Contrast）',
    'dec.s3': '指向正确答案 vs. 干扰项的 1 维对比方向',
    'dec.n4': '错误选项子空间（Wrong-Label）',
    'dec.s4': '明显弱于完整的共享答案子空间',
    'dec.n5': '随机词表子空间对照（Random Vocab）',
    'dec.s5': '排除“只要做子空间投影减少能量就会掉分”的数值假象',
    's3.index': '03 / 实证检验',
    's3.title': '跨规模泛化、100 次随机对照与效应恢复结果',
    's3.note': '点击任意图表可查看大图',
    'res.f1.t': 'Top-<i>k</i> 敏感度曲线（<i>k</i> &isin; {1, 2, 4, 8, 16}）',
    'res.f1.c': '排除刻意挑特定 <i>k</i> 值的巧合（所有 <i>k</i> 下 20 组随机对照均 0/20 超越）。',
    'res.f2.t': '逐样本方向中介相关性（<code>L24 attn_out</code>）',
    'res.f2.c': '子空间消融与整组件消融在单题上高度同步（Pearson <i>r</i> = 0.833，<i>&rho;</i> = 0.785）。',
    'res.f3.t': '跨规模与跨任务验证（Qwen2.5-7B vs. 14B）',
    'res.f3.c': '冻结 top-8 在 MMLU Broad (0.832 / 0.897)、ARC 296 (0.858 / 0.900)、OpenBookQA (0.800 / 0.885)、CSQA (0.845 / 0.889) 与 MMLU-Pro non-math (0.823 / 0.853) 上均稳定有效。',
    'tbl54.title': '100 次同规模随机组件对照检验（Table 5-4）',
    'tbl54.th1': '测试基准（<i>N</i> = 480）',
    'tbl54.th2': '模型',
    'tbl54.th3': 'Top-8 降幅',
    'tbl54.th4': '随机均值 &plusmn; 标准差',
    'tbl54.th5': '随机最大值',
    'tbl54.th6': '随机 &ge; Top-8',
    'tbl54.th7': '差值 95% Bootstrap CI',
    'tbl54.note': '6 个核心设置均将冻结的 <code>top-8</code> 与 100 次随机抽取的同规模组件组对比；<em>差值 95% Bootstrap CI</em> 为配对降幅差（Selected &minus; Random Mean）的置信区间，全部显著大于 0。',
    'comp.title': '组件结构特征：集中分布在中后层（Figure 5-2 &amp; Table 5-3）',
    'comp.f.t': '中后层深度分布散点图（Figure 5-2）',
    'comp.f.c': '平均相对深度为 <strong>0.819</strong>（7B）与 <strong>0.779</strong>（14B）；两个尺寸各自独立选出 <code>4 attn_out + 4 mlp_out</code>。',
    'comp.legend': 'Table 5-3 · 发现阶段 <code>KnowledgeSelectivity</code> 排名',
    'comp.meta7': '平均深度 0.819 · 4 attn + 4 mlp',
    'comp.meta14': '平均深度 0.779 · 4 attn + 4 mlp',
    'comp.caption': '入选组件精准落在 Transformer 从“语义整合”过渡到“符号输出”的中后层区间，与其作为“证据到符号裁决器”的功能定位完全吻合。',
    's4.index': '04 / 边界与局限',
    's4.title': '反伪影实验与诚实的结论边界',
    's4.note': '主动测试机理在哪里成立，又在哪里停止',
    'b1.t': '非知识任务对照（<code>TNEWS</code>）',
    'b1.tag': '对照验证',
    'b1.c': '在几乎不依赖百科记忆的中文新闻分类选择题（<code>TNEWS</code>）上，同一组 <code>top-8</code> 仍造成显著降幅：7B 为 <strong>11.778</strong> vs 随机 2.572 &plusmn; 2.678（<code>0/100</code>）；14B 为 <strong>13.804</strong> vs 随机 1.537 &plusmn; 1.821（<code>0/100</code>）。证明它们管的是“受限候选裁决”，而不是单纯背知识。',
    'b2.t': '强制标签与提示格式扰动',
    'b2.tag': '已验证',
    'b2.c': '强制标签准确率达 <strong>0.942</strong>；改变提问模板与选项数量后，入选组与随机组的差距依然保持，排除了“死板偏向特定选项位置/固定字母模板”的假象。',
    'b3.t': '多词元完整序列完形（<i>N</i> = 480）',
    'b3.tag': '明确边界',
    'b3.c': '当不输出 <code>A/B/C/D</code> 字母、而直接对完整文本序列打分时，候选对比边界降幅仍高于随机对照（<strong>4.9724</strong> vs 1.1175 &plusmn; 2.9002，<code>1/20</code> 随机超越，95% CI [2.6081, 5.1046]），但原始目标序列得分自身出现明显的随机长尾——再次说明这是<strong>受限候选裁决机制</strong>，而非开放式知识检索。',
    'b4.t': '模型家族边界与未来展望',
    'b4.tag': '研究范围',
    'b4.c': '目前结论明确限定在 <code>Qwen2.5-Instruct</code> 系列（在 <code>Tulu-3-8B</code> 与 Mistral 上的探索性测试显示答案子空间集中度较弱，仅 4.3% vs 47.5%），且<strong>组件级因果证据还不是完整的 circuit</strong>。后续工作计划向 attention head、路径（path）和 SAE feature 级机制扩展，并覆盖数学、多步推理和开放生成等非 MCQ 任务。',
    'cta.kicker': '继续了解',
    'cta.text': '查看完整科研与工程经历，或直接下载单页学术简历。',
    'cta.back': '&larr; 返回个人主页',
    'cta.cv': '个人简历 (PDF)',
    'footer.note': '本科毕业论文导览 · 原生 HTML、CSS 与 SVG 构建'
  };

  function applyLang(lang, persist) {
    var isZh = lang === 'zh';
    if (isZh) {
      root.setAttribute('data-lang', 'zh');
      root.lang = 'zh-CN';
      document.title = '本科毕业论文导览 — 徐一冉';
    } else {
      root.removeAttribute('data-lang');
      root.lang = 'en';
      document.title = 'B.S. Thesis Walkthrough — Yiran Xu';
    }

    originals.forEach(function (item) {
      var nextVal = isZh && Object.prototype.hasOwnProperty.call(zh, item.key) ? zh[item.key] : item.value;
      if (item.isSvg) {
        item.el.textContent = nextVal;
      } else {
        item.el.innerHTML = nextVal;
      }
    });

    if (langToggle) {
      langToggle.setAttribute('aria-label', isZh ? 'Switch language to English' : 'Switch language to Chinese');
      langToggle.querySelectorAll('[data-lang-opt]').forEach(function (opt) {
        opt.classList.toggle('is-active', opt.getAttribute('data-lang-opt') === (isZh ? 'zh' : 'en'));
      });
    }

    if (persist) {
      try {
        localStorage.setItem('yiran-thesis-lang', isZh ? 'zh' : 'en');
      } catch (e) {}
    }
  }

  var initialLang = root.getAttribute('data-lang') === 'zh' ? 'zh' : 'en';
  applyLang(initialLang, false);

  if (langToggle) {
    langToggle.addEventListener('click', function () {
      var nextLang = root.getAttribute('data-lang') === 'zh' ? 'en' : 'zh';
      applyLang(nextLang, true);
    });
  }
})();
