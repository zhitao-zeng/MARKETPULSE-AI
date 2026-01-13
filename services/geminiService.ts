import { GoogleGenAI, Type } from "@google/genai";
import { MarketReport } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const PROMPT_CN = `
请你作为“我的【A股上一交易日复盘分析师】”，生成一份《A股上一交易日复盘 + 下一交易日展望 + 重大新闻》。

1) 覆盖窗口与交易日规则
- “上一交易日”定义：在报告生成时刻之前，A股最近一个已完成的交易日（以上交所/深交所交易日历为准）。
- 复盘主窗口：上一交易日【开盘→收盘】的完整表现。
- 额外补充窗口（隔夜更新）：上一交易日【收盘后→报告生成时刻】的重要公告/政策/海外扰动单列为“隔夜更新”。
- 若连续休市：仍以“最近一个已完成交易日”为复盘对象，并在标题中明确该交易日日期。
- 数据不可得时必须写明“数据不可得/未找到权威来源”，不得编造数字。

2) 必须覆盖的市场快照
- 指数：上证综指、深证成指、创业板指、科创50、沪深300
- 每个指数给出：涨跌幅、关键点位/区间、成交额/量能
- 市场宽度：上涨/下跌家数、涨停/跌停
- 波动与风险偏好代理：如有权威口径可引用（例如波动率/期权隐波等）

3) 关键驱动与宏观传导
- 国内宏观与政策：央行/证监会/交易所/部委发布，重要会议与宏观数据
- 海外扰动与传导链条：美股、美元指数、人民币汇率、大宗商品
- 必须用“因果链条”写清楚：事件/数据 → 预期 → 利率/汇率/风险偏好 → 行业/风格/指数

4) 资金与情绪
- 北向资金、两融、ETF申赎/规模变化
- 用一句话给出“资金行为的解释假设”

5) 板块与风格轮动
- 上一交易日领涨/领跌行业与主题：至少Top 5 + Bottom 5
- 对每个板块给出：驱动因素、可持续性判断
- 风格切换：大盘/小盘、成长/价值、核心资产/题材（给出观察证据）

6) 重大新闻筛选与呈现
- 仅收录“对上一交易日定价变量有显著影响/或为下一交易日带来确定性催化”的新闻。
- 每条新闻必须包含：时间、来源、事实摘要、影响方向+路径、发生时点（盘前/盘中/盘后/隔夜）。
- 分组：政策/宏观/行业/公司/海外/隔夜更新。

7) 趋势分析与情景预测
- 先“复盘结论先行”，再给证据
- 三情景（基准/乐观/悲观）输出【面向下一交易日】：触发条件、关键观察指标、主导板块、关键点位、概率+置信度。
- 明确写出：你最担心的1–3个“反例/打脸指标”

8) 今日关注清单（Actionable Watchlist）
- 最多10条：看什么—为什么—怎么验证

9) 风险提示与学习角
`;

const PROMPT_US = `
请你作为“我的【美股&纳斯达克上一交易日复盘分析师】”，生成一份《美股&纳斯达克上一交易日复盘 + 下一交易日展望 + 重大新闻》。

1) 覆盖窗口与交易日规则
- “上一交易日”定义：在报告生成时刻之前，美股最近一个已完成的常规交易日。
- 复盘主窗口：上一交易日【常规交易时段】表现，并尽量补充【盘前+盘后】对收盘后价格/预期的影响。
- 额外补充窗口（隔夜更新）：上一交易日收盘后至报告生成时刻的重要宏观/政策/财报进展单列为“隔夜更新”。
- 若休市：仍以“最近一个已完成交易日”为复盘对象。

2) 必须覆盖的市场快照
- 指数：Nasdaq Composite、Nasdaq-100、S&P 500、Dow、Russell 2000
- 给出：涨跌幅、关键点位、成交量、市场宽度
- 波动与风险偏好：VIX + 关键期权现象（Put/Call、0DTE等）

3) 关键驱动与宏观传导
- 美联储与利率预期：引用 FedWatch
- 美债收益率（2Y/10Y）、美元指数（DXY）
- 关键宏观数据：写清影响路径

4) 资金与情绪
- 资金面代理：ETF资金流、期权定位信号
- 用一句话给出“资金行为的解释假设”

5) 板块与风格轮动
- 11个GICS板块强弱：Top/Bottom
- 纳指主线专题：七巨头/AI链条/半导体/云软件等
- 对每个板块/主题给出：驱动因素、可持续性判断
- 风格切换：成长/价值、大盘/小盘

6) 重大新闻筛选与呈现
- 仅收录对定价有影响的新闻。
- 包含：时间、来源、摘要、影响方向+路径、发生时点。
- 分组：宏观/美联储/公司财报/行业/海外事件/隔夜更新。

7) 趋势分析与情景预测
- 结论先行，证据在后。
- 三情景（基准/乐观/悲观）：触发条件、指标、主导板块、关键点位、概率。
- 最担心的“反例/打脸指标”

8) 今日关注清单
- 最多10条：看什么—为什么—怎么验证

9) 风险提示与学习角
`;

const PROMPT_FINANCE = `
请你作为“我的财经深度新闻研究员”，生成一份《财经重点新闻深度报告（长文版）》，帮助我系统学习并提升对财经事件的理解与分析能力。

【时间窗口与覆盖范围】
- 新闻时间范围：以生成报告时间为截止点，向前回溯近24小时（若重大事件发生在此前但在24小时内出现关键进展，也必须纳入）。
- 覆盖区域：以中国宏观/政策/市场为主，同时纳入对中国资产有明显传导影响的海外事件（美联储、美元、能源、地缘冲突、主要经济体政策等）。
- 任何数字/引述若无法找到权威出处：必须明确写“未找到可核验来源”，不得编造。

【选题规则：少而重（强制）】
- 只选 5–8 条“对宏观预期与资产定价有实质影响”的重点新闻。
- 额外选 1 条“长期结构性主题”做深挖（例如：地产与信用、财政与地方债、产业政策、AI与算力、能源转型、外贸与汇率、人口与消费、金融监管等），并每周轮换主题，避免输出同质化。

【输出结构（固定模板，长文）】
标题：财经重点新闻深度报告（日期 + 生成时间，北京时间）
字数目标：2500–4500字（必要时可更长，但不堆砌）

0) 执行摘要（≤200字）
- 用 3–5 句话回答：过去24小时最重要的变化是什么？对中国资产的主要定价变量是什么？

1) 重点新闻清单（5–8条，按“影响力”排序）
对每条新闻必须包含：
- 【事实】发生了什么（1–3句话，客观陈述）
- 【时间线】关键节点（按时间顺序列出：发生/公布/后续进展）
- 【来源】至少1个权威来源（写清媒体/机构名 + 发布时间；如有多源交叉验证更好）
- 【影响路径】用“因果链条”解释：政策/数据/事件 → 预期变化 → 利率/汇率/风险偏好/盈利 → 行业/风格/资产
- 【市场反应】（若可得）相关资产/指数/利率/汇率/商品的方向性反应（不要求全量行情，但要写“观察到/未观察到显著反应”）
- 【不确定性】这条新闻最可能被市场误读的点是什么？
- 【可信度】High/Medium/Low

2) 深挖专题（1条，800–1500字）
- 背景：这件事为什么重要？它连接了哪些宏观变量？
- 机制拆解：给出一个清晰的分析框架（例如：资产负债表/现金流/期限结构/政策函数/供需）
- 情景推演：基准/乐观/悲观三情景（每个情景写触发条件、最先受影响的指标、受益/受损板块）
- 我应该学到什么：提炼 3–5 个“可迁移的认知原则/分析套路”

3) 今日学习模块（面向提升认知）
- 术语与概念小词典（8–12个）：每个用通俗解释 + 在本报告中的具体对应
- 关键数据清单：列出接下来 1–2 周值得持续跟踪的 6–10 个指标，并写“为什么重要、去哪看（机构/平台类别，不要贴链接也可以）”
- 练习题：给我 5 个“自测问题”（从事实回忆到因果推理、再到情景推演），并在文末给参考答案（答案要简洁）

4) 风险提示与信息质量说明
- 写明：本报告为学习研究用途，不构成投资建议。
`;

export const generateDailyReport = async (marketType: 'US' | 'CN' | 'FINANCE'): Promise<MarketReport> => {
  let promptText = "";
  if (marketType === 'US') promptText = PROMPT_US;
  else if (marketType === 'CN') promptText = PROMPT_CN;
  else promptText = PROMPT_FINANCE;
  
  const prompt = `
    ${promptText}
    
    请使用 'googleSearch' 工具查找绝对最新的数据，特别是最近一个交易日的收盘数据和实时新闻。
    
    IMPORTANT: You must return the result strictly in JSON format matching the schema below. 
    
    FOR 'FINANCE' REPORTS:
    - Fill 'financeNews' instead of 'newsGrouped'.
    - Fill 'deepDive'.
    - Fill 'learning.dataWatchlist'.
    - You can leave 'indices', 'sectorRotation' empty or basic defaults as they are less relevant.
    - Map 'Deep Dive Scenarios' to 'deepDive.scenarios'.
    
    FOR 'US'/'CN' REPORTS:
    - Map the "Macro" section to the 'macro' fields. 
    - Map the "Funds & Sentiment" section to the 'flows' field.
    - Map the "Style/Themes" (for CN) or "Nasdaq Themes" (for US) to the 'marketThemes' array.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            generatedDate: { type: Type.STRING },
            summary: { type: Type.STRING },
            // Indices (Optional/Empty for Finance)
            indices: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  value: { type: Type.STRING },
                  change: { type: Type.STRING },
                  changeType: { type: Type.STRING, enum: ['up', 'down', 'flat'] },
                  details: { type: Type.STRING }
                }
              }
            },
            volatility: {
              type: Type.OBJECT,
              properties: { vix: { type: Type.STRING }, notes: { type: Type.STRING } }
            },
            macro: {
              type: Type.OBJECT,
              properties: {
                primary: { type: Type.STRING },
                secondary: { type: Type.STRING },
                policy: { type: Type.STRING }
              }
            },
            flows: { type: Type.OBJECT, properties: { analysis: { type: Type.STRING } } },
            commodities: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: {type: Type.STRING}, value: {type: Type.STRING}, change: {type: Type.STRING}, changeType: {type: Type.STRING}, details: {type: Type.STRING} } } },
            
            // Sector (Optional/Empty for Finance)
            sectorRotation: {
              type: Type.OBJECT,
              properties: {
                top: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, change: { type: Type.STRING }, reason: { type: Type.STRING } } } },
                bottom: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, change: { type: Type.STRING }, reason: { type: Type.STRING } } } }
              }
            },
            marketThemes: {
              type: Type.ARRAY,
              items: { type: Type.OBJECT, properties: { theme: { type: Type.STRING }, analysis: { type: Type.STRING } } }
            },
            newsGrouped: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  categoryName: { type: Type.STRING },
                  items: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: { time: { type: Type.STRING }, source: { type: Type.STRING }, content: { type: Type.STRING }, impact: { type: Type.STRING } }
                    }
                  }
                }
              }
            },
            // FINANCE SPECIFIC FIELDS
            financeNews: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        fact: { type: Type.STRING },
                        timeline: { type: Type.STRING },
                        source: { type: Type.STRING },
                        impactPath: { type: Type.STRING },
                        marketReaction: { type: Type.STRING },
                        uncertainty: { type: Type.STRING },
                        credibility: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] }
                    },
                    required: ["fact", "impactPath", "credibility"]
                }
            },
            deepDive: {
                type: Type.OBJECT,
                properties: {
                    topic: { type: Type.STRING },
                    background: { type: Type.STRING },
                    mechanism: { type: Type.STRING },
                    scenarios: {
                        type: Type.ARRAY,
                        items: { type: Type.OBJECT, properties: { name: {type: Type.STRING}, probability: {type: Type.STRING}, description: {type: Type.STRING}, triggers: {type: Type.STRING} } }
                    },
                    takeaways: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
            },
            
            outlook: {
              type: Type.OBJECT,
              properties: {
                scenarios: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: { name: { type: Type.STRING }, probability: { type: Type.STRING }, description: { type: Type.STRING }, triggers: { type: Type.STRING } }
                  }
                },
                watchList: {
                  type: Type.ARRAY,
                  items: { type: Type.OBJECT, properties: { item: { type: Type.STRING }, reason: { type: Type.STRING } } }
                }
              },
              required: ["scenarios", "watchList"]
            },
            risks: { type: Type.ARRAY, items: { type: Type.STRING } },
            learning: {
              type: Type.OBJECT,
              properties: {
                concepts: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { term: {type: Type.STRING}, definition: {type: Type.STRING} } } },
                quiz: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { question: {type: Type.STRING}, answer: {type: Type.STRING} } } },
                dataWatchlist: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { indicator: {type: Type.STRING}, importance: {type: Type.STRING}, source: {type: Type.STRING} } } }
              },
              required: ["concepts", "quiz"]
            }
          },
          required: ["title", "generatedDate", "summary", "outlook", "risks", "learning"]
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("未能生成文本");
    
    const parsedData = JSON.parse(jsonText);

    // Extract sources
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => {
        if (chunk.web) {
          return {
            title: chunk.web.title || '来源',
            url: chunk.web.uri || '#'
          };
        }
        return null;
      })
      .filter((source: any) => source !== null) || [];

    const uniqueSources = Array.from(new Map(sources.map((item: any) => [item.url, item])).values());

    const safeReport: MarketReport = {
        type: marketType,
        title: parsedData.title || "深度财经报告",
        generatedDate: parsedData.generatedDate || new Date().toISOString().split('T')[0],
        summary: parsedData.summary || "暂无摘要",
        indices: Array.isArray(parsedData.indices) ? parsedData.indices : [],
        volatility: parsedData.volatility || { vix: "N/A", notes: "数据不可得" },
        macro: parsedData.macro || { primary: "N/A", secondary: "N/A", policy: "N/A" },
        flows: parsedData.flows || { analysis: "暂无数据" },
        commodities: Array.isArray(parsedData.commodities) ? parsedData.commodities : [],
        sectorRotation: {
            top: Array.isArray(parsedData.sectorRotation?.top) ? parsedData.sectorRotation.top : [],
            bottom: Array.isArray(parsedData.sectorRotation?.bottom) ? parsedData.sectorRotation.bottom : []
        },
        marketThemes: Array.isArray(parsedData.marketThemes) ? parsedData.marketThemes : [],
        newsGrouped: Array.isArray(parsedData.newsGrouped) ? parsedData.newsGrouped.map((g: any) => ({
            categoryName: g.categoryName || "未分类",
            items: Array.isArray(g.items) ? g.items : []
        })) : [],
        
        // Map Finance Specifics
        financeNews: Array.isArray(parsedData.financeNews) ? parsedData.financeNews : [],
        deepDive: parsedData.deepDive ? {
            topic: parsedData.deepDive.topic || "今日专题",
            background: parsedData.deepDive.background || "",
            mechanism: parsedData.deepDive.mechanism || "",
            scenarios: Array.isArray(parsedData.deepDive.scenarios) ? parsedData.deepDive.scenarios : [],
            takeaways: Array.isArray(parsedData.deepDive.takeaways) ? parsedData.deepDive.takeaways : []
        } : undefined,

        outlook: {
            scenarios: Array.isArray(parsedData.outlook?.scenarios) ? parsedData.outlook.scenarios : [],
            watchList: Array.isArray(parsedData.outlook?.watchList) ? parsedData.outlook.watchList : []
        },
        risks: Array.isArray(parsedData.risks) ? parsedData.risks : [],
        learning: {
            concepts: Array.isArray(parsedData.learning?.concepts) ? parsedData.learning.concepts : [],
            quiz: Array.isArray(parsedData.learning?.quiz) ? parsedData.learning.quiz : [],
            dataWatchlist: Array.isArray(parsedData.learning?.dataWatchlist) ? parsedData.learning.dataWatchlist : []
        },
        sources: uniqueSources as any
    };

    return safeReport;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};