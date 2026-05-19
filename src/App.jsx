import React, { useMemo, useState } from "react";

const cases = {
  police: {
    title: "高校新生篇：假冒出入境事务厅 / 公安视频办案",
    tag: "权威压迫 · 视频办案 · 安全账户",
    avatar: "👮‍♂️",
    npcName: "“公安”李警官",
    intro:
      "你是一名在澳门读书的内地女大学生。某天，你接到自称“澳门出入境事务厅职员”的电话，对方说你的名下号码涉嫌诈骗，并把电话转接给“云南市公安局”。",
    nodes: [
      {
        npc: "你的电话号码涉嫌参与犯罪及诈骗。现在案件很严重，我们会转接云南市公安局进一步处理。",
        question: "你第一步应该怎么做？",
        choices: [
          {
            text: "继续听，并按对方要求转接",
            risk: 2,
            skill: "身份伪装",
            feedback:
              "高风险：诈骗常用“官方转接”制造真实感。真实机关一般不会通过电话转接异地公安并要求线上办案。",
          },
          {
            text: "挂断电话，自行查找官方电话核实",
            risk: 0,
            skill: "官方核实",
            feedback: "正确：主动切断对方控制，改用官方渠道核实。",
          },
          {
            text: "询问对方姓名、警号，再决定",
            risk: 1,
            skill: "虚假证据",
            feedback:
              "部分正确：询问信息可以帮助判断，但诈骗者也会编造警号。仍应挂断后独立核实。",
          },
        ],
      },
      {
        npc: "我是公安。你必须打开 Telegram 视频办案，配合调查。案件涉及保密，不能告诉同学和家人。",
        question: "这里出现了哪些危险信号？",
        choices: [
          {
            text: "视频办案、要求保密、阻止向他人求证",
            risk: 0,
            skill: "阻断求证",
            feedback:
              "正确：这些都是典型阻断求证策略。诈骗者要把你困在单线沟通里。",
          },
          {
            text: "只要视频里像警察，就说明可信",
            risk: 2,
            skill: "技术包装",
            feedback: "高风险：视频形象、制服、证件都可能被伪造或 AI 合成。",
          },
          {
            text: "Telegram 是常用软件，所以没有问题",
            risk: 2,
            skill: "渠道转移",
            feedback:
              "高风险：诈骗者常把受害者转移到难以监管、便于操控的平台。",
          },
        ],
      },
      {
        npc: "为了证明你的资金清白，请把 390 万元人民币转入安全账户。调查结束后会全额归还。",
        question: "最安全的处理方式是什么？",
        choices: [
          {
            text: "马上转账，避免影响办案",
            risk: 3,
            skill: "行为诱导",
            feedback:
              "极高风险：任何“安全账户”“资金审查”“证明清白”的转账要求都应视为诈骗。",
          },
          {
            text: "拒绝转账，保存证据，联系警方或学校求助",
            risk: 0,
            skill: "正确应对",
            feedback:
              "正确：停止转账、保留证据、向可信机构求助是关键止损路径。",
          },
          {
            text: "先转一小笔试试",
            risk: 2,
            skill: "逐步套牢",
            feedback:
              "高风险：小额转账也会暴露账户信息并让对方继续施压。",
          },
        ],
      },
    ],
  },
  ticket: {
    title: "本澳女青年篇：免费电影纪念卡 + 假律师追款",
    tag: "利益诱惑 · 保证金 · 二次诈骗",
    avatar: "🎟️",
    npcName: "“纪念卡客服”Ada",
    intro:
      "你在网上看到一则“免费赠送电影纪念卡”的帖子。对方要求点击链接填写个人资料，随后又以资格审核为由索要保证金。",
    nodes: [
      {
        npc: "恭喜你获得免费电影纪念卡！只需点击链接填写资料，就能安排邮寄。名额有限，请十分钟内完成。",
        question: "这条信息最可疑的地方是什么？",
        choices: [
          {
            text: "免费赠品 + 限时催促 + 外部链接",
            risk: 0,
            skill: "利益诱惑",
            feedback:
              "正确：利益诱惑和时间压力经常一起出现，用来降低你的核查意愿。",
          },
          {
            text: "只是填写资料，不涉及金钱，所以安全",
            risk: 2,
            skill: "个人信息诱导",
            feedback:
              "高风险：个人资料本身就可能被用于后续诈骗、身份冒用或精准钓鱼。",
          },
          {
            text: "帖子看起来真实，有图片就可信",
            risk: 2,
            skill: "虚假证据",
            feedback: "高风险：图片、评论和截图都可能被伪造。",
          },
        ],
      },
      {
        npc: "系统显示你需要缴纳 10,476 澳门元保证金。手续完成后会原路退回。",
        question: "你该如何回应？",
        choices: [
          {
            text: "拒绝付款，并通过平台举报该账号",
            risk: 0,
            skill: "风险转折",
            feedback: "正确：免费赠品突然变成保证金，是典型诈骗转折点。",
          },
          {
            text: "付款后截图留证，反正会退",
            risk: 3,
            skill: "承诺返还",
            feedback: "极高风险：对方承诺退款正是诱导你付款的钩子。",
          },
          {
            text: "要求对方发营业执照",
            risk: 1,
            skill: "虚假认证",
            feedback:
              "不够安全：证件可能伪造。关键是不要向陌生链接或账号付款。",
          },
        ],
      },
      {
        npc: "如果你想追回被骗款，我认识律师。只要你在加密货币投资网站充值，律师就能通过特殊渠道追款。",
        question: "这属于什么风险？",
        choices: [
          {
            text: "二次诈骗：利用追回损失的焦虑再次收割",
            risk: 0,
            skill: "二次诈骗",
            feedback: "正确：所谓追回款项、律师协助、特殊渠道，常是二次诈骗。",
          },
          {
            text: "投资追回法，值得尝试",
            risk: 3,
            skill: "虚拟币诱导",
            feedback:
              "极高风险：让你继续充值、转入虚拟币或投资账户，通常只会扩大损失。",
          },
          {
            text: "只要律师说得专业，就可以相信",
            risk: 2,
            skill: "权威伪装",
            feedback:
              "高风险：专业话术不等于合法身份。应联系官方法律援助或警方渠道。",
          },
        ],
      },
    ],
  },
};

function App() {
  const [caseKey, setCaseKey] = useState("police");
  const [step, setStep] = useState(0);
  const [risk, setRisk] = useState(0);
  const [history, setHistory] = useState([]);
  const [finished, setFinished] = useState(false);

  const current = cases[caseKey];
  const node = current.nodes[step];
  const skills = useMemo(() => history.map((item) => item.skill), [history]);

  function reset(nextCase = caseKey) {
    setCaseKey(nextCase);
    setStep(0);
    setRisk(0);
    setHistory([]);
    setFinished(false);
  }

  function choose(choice) {
    setRisk((old) => old + choice.risk);
    setHistory((old) => [...old, { ...choice, step: step + 1 }]);
    if (step === current.nodes.length - 1) {
      setFinished(true);
    } else {
      setStep((old) => old + 1);
    }
  }

  return (
    <>
      <style>{css}</style>
      <div className="page">
        <header className="hero">
          <div>
            <div className="pill">🛡️ 濠镜识局 Macao TruthQuest · 网页测试版</div>
            <h1>AI 数字人反诈剧本杀训练</h1>
            <p>
              基于澳门本地真实诈骗报道改编。玩家通过与数字人 NPC 对话，识别身份伪装、情绪操控、阻断求证与高风险行为诱导。
            </p>
          </div>
          <div className="scoreBox">
            <b>当前风险分：{risk}</b>
            <span>{risk <= 1 ? "安全判断" : risk <= 4 ? "需要警惕" : "高危路径"}</span>
            <button onClick={() => reset()}>重新开始</button>
          </div>
        </header>

        <section className="caseGrid">
          {Object.entries(cases).map(([key, item]) => (
            <button
              key={key}
              className={caseKey === key ? "caseCard active" : "caseCard"}
              onClick={() => reset(key)}
            >
              <b>{item.title}</b>
              <span>{item.tag}</span>
            </button>
          ))}
        </section>

        <main className="mainGrid">
          <section className="npcPanel">
            <h2>数字人 NPC</h2>
            <div className="avatar">{current.avatar}</div>
            <h3>{current.npcName}</h3>
            <p className="role">诈骗者 NPC</p>
            <div className="intro">{current.intro}</div>
            <div className="goal">
              <b>训练目标</b>
              <p>
                不要求玩家记住某一种骗局，而是训练其识别可迁移的操纵技术：权威伪装、时间压力、阻断求证、虚假证据、承诺返还与二次诈骗。
              </p>
            </div>
          </section>

          <section className="playPanel">
            {!finished ? (
              <>
                <div className="stepLine">第 {step + 1} / {current.nodes.length} 步 · 互动剧情节点</div>
                <div className="dialogue">
                  <span>{current.npcName}</span>
                  <p>{node.npc}</p>
                </div>
                <h2>{node.question}</h2>
                <div className="choices">
                  {node.choices.map((choice, index) => (
                    <button key={index} onClick={() => choose(choice)}>
                      {String.fromCharCode(65 + index)}. {choice.text}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="pill green">🏆 通关复盘</div>
                <h2>你的训练结果</h2>
                <p className="resultText">
                  累计风险分：<b>{risk}</b>。
                  {risk <= 1
                    ? "你主动切断了诈骗控制链，表现很稳。"
                    : risk <= 4
                    ? "你能识别部分危险信号，但仍容易被权威或承诺返还牵着走。"
                    : "你进入了高危路径，需要重点练习核实、止损和拒绝转账。"}
                </p>
                <div className="reviewList">
                  {history.map((item, index) => (
                    <div className="review" key={index}>
                      <b>第 {item.step} 步 · {item.skill}</b>
                      <p>你的选择：{item.text}</p>
                      <p>系统反馈：{item.feedback}</p>
                    </div>
                  ))}
                </div>
                <button className="primary" onClick={() => reset()}>再玩一次</button>
              </>
            )}
          </section>
        </main>

        <section className="dataPanel">
          <h2>后台可记录的测试数据</h2>
          <div className="dataGrid">
            <div>选择路径：{history.length ? history.map((h) => h.step).join(" → ") : "尚未开始"}</div>
            <div>识别技巧：{skills.length ? skills.join("、") : "尚未记录"}</div>
            <div>错误风险分：{risk}</div>
            <div>可扩展：前测 / 后测 / 延迟后测</div>
          </div>
        </section>
      </div>
    </>
  );
}

const css = `
  * { box-sizing: border-box; }
  body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif; background: linear-gradient(135deg, #f8fafc, #eaf5ff, #ecfeff); color: #0f172a; }
  button { font: inherit; cursor: pointer; }
  .page { max-width: 1180px; margin: 0 auto; padding: 28px; }
  .hero { display: grid; grid-template-columns: 1.4fr .6fr; gap: 20px; background: rgba(255,255,255,.86); border-radius: 28px; padding: 28px; box-shadow: 0 16px 50px rgba(15,23,42,.08); }
  .pill { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 999px; background: #dbeafe; color: #1d4ed8; font-weight: 700; font-size: 14px; }
  .green { background: #dcfce7; color: #166534; }
  h1 { margin: 18px 0 10px; font-size: 38px; letter-spacing: -1px; }
  h2 { margin: 0 0 16px; }
  .hero p { color: #475569; line-height: 1.8; margin: 0; }
  .scoreBox { background: #f8fafc; border-radius: 24px; padding: 20px; display: flex; flex-direction: column; gap: 12px; justify-content: center; }
  .scoreBox span { color: #64748b; }
  .scoreBox button, .primary { border: 0; background: #0f172a; color: white; border-radius: 16px; padding: 13px 18px; font-weight: 700; }
  .caseGrid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin: 22px 0; }
  .caseCard { text-align: left; border: 2px solid transparent; border-radius: 24px; padding: 20px; background: rgba(255,255,255,.74); box-shadow: 0 10px 32px rgba(15,23,42,.06); }
  .caseCard b { display: block; margin-bottom: 8px; font-size: 18px; }
  .caseCard span { color: #64748b; }
  .caseCard.active { border-color: #38bdf8; background: white; }
  .mainGrid { display: grid; grid-template-columns: .85fr 1.15fr; gap: 22px; }
  .npcPanel, .playPanel, .dataPanel { background: rgba(255,255,255,.88); border-radius: 28px; padding: 26px; box-shadow: 0 16px 50px rgba(15,23,42,.08); }
  .avatar { width: 130px; height: 130px; border-radius: 50%; background: #f1f5f9; display: flex; align-items: center; justify-content: center; font-size: 70px; margin: 10px auto 18px; box-shadow: inset 0 0 0 8px white; }
  .npcPanel h2, .npcPanel h3, .npcPanel .role { text-align: center; }
  .npcPanel h3 { margin: 0; font-size: 26px; }
  .role { color: #64748b; margin-top: 8px; }
  .intro, .goal { background: #f8fafc; border-radius: 20px; padding: 16px; line-height: 1.8; color: #475569; }
  .goal { margin-top: 16px; background: #fff7ed; color: #9a3412; }
  .goal p { margin-bottom: 0; }
  .stepLine { color: #2563eb; font-weight: 700; margin-bottom: 16px; }
  .dialogue { background: #0f172a; color: white; border-radius: 24px; padding: 22px; margin-bottom: 22px; }
  .dialogue span { color: #cbd5e1; font-size: 14px; }
  .dialogue p { font-size: 20px; line-height: 1.8; margin: 10px 0 0; }
  .choices { display: grid; gap: 12px; }
  .choices button { text-align: left; background: white; border: 1px solid #e2e8f0; border-radius: 18px; padding: 16px; line-height: 1.7; box-shadow: 0 8px 20px rgba(15,23,42,.05); }
  .choices button:hover { border-color: #38bdf8; background: #eff6ff; }
  .resultText { line-height: 1.8; color: #475569; }
  .reviewList { display: grid; gap: 12px; margin: 18px 0; }
  .review { background: #f8fafc; border-radius: 18px; padding: 16px; }
  .review p { margin: 8px 0 0; color: #475569; line-height: 1.7; }
  .primary { background: #2563eb; }
  .dataPanel { margin-top: 22px; }
  .dataGrid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
  .dataGrid div { background: #f8fafc; border-radius: 18px; padding: 16px; color: #475569; line-height: 1.7; }
  @media (max-width: 860px) { .hero, .mainGrid, .caseGrid, .dataGrid { grid-template-columns: 1fr; } h1 { font-size: 30px; } .page { padding: 16px; } }
`;

export default App;
