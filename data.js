/* 数据源：微信高频量化政策日报（TikHub 微信检索 + WebSearch 公众号域名替代通道）
   生成时间：2026-12-23 20:28
   说明：字段忠于检索结果与原始留档（account/title/date 为源数据），
        note 为源正文摘录或原留档注记，未扩写、未推测。
        ARTICLES 为滚动 2 天窗口：本轮合格新增（new: true）+ 仍在窗口内、
        上一轮已列入的条目（new: false）。
   本轮异常：主通道 TikHub 链路正常、免费自检通过，但账户余额仍为
        $0.001 现金 + $0.05 免费额度；wechat_search/v2/fetch_search 单次探针
        返回 HTTP 402（该路由需付费、不接受免费额度）→ 立即中止，命中 0 篇。
        替代通道 WebSearch（限定 mp.weixin.qq.com）10 次查询中 8 次 0 返回，
        1 次返回 12-22 电力/财经综合快讯（无主题专指项）、
        1 次返回东吴证券研报推广稿（QFII 重仓指数表，与主题无关），合格新增 0 条。
   覆盖说明：见下方 coverageNote。 */

window.REPORT_META =
{
  "title": "中国高频量化 · 政策与技术变化监控",
  "subtitle": "微信公众号情报 ｜ 交易所规则 · 监管动向 · 交易接入 · 机房线路 · 外资与做市",
  "windowLabel": "近 2 天（2026-12-21 20:28 ~ 2026-12-23 20:28）",
  "updatedAt": "2026-12-23 20:28（TikHub 402 余额不足 · 替代通道 0 条新增）",
  "channelLabel": "TikHub API（HTTP 402 余额不足，不可用）＋ WebSearch 公众号域名替代",
  "channel": "微信公众号文章（TikHub API 免费自检 status 通过、wechat_search 端点单次探针 HTTP 402 需付费且不接受免费额度；替代通道 WebSearch 限定 mp.weixin.qq.com · freshness=2 天 · 本地 now-2days 过滤）",
  "coverageNote": "【主通道不可用（HTTP 402 余额不足）· 替代通道 0 条新增】主通道状态：本轮开跑先做免费自检，tikhub.py status 返回「正常可用」，api.tikhub.io 链路可连（12-11/12-18/12-22 三轮的 TLS 连接被重置本轮未复现），账户余额 $0.001 现金 + $0.05 免费额度，当日已用 1 次（免费自检）。随后对 wechat_search/v2/fetch_search 做单次探针，返回 HTTP 402「Insufficient balance, this endpoint requires payment and does not accept free credit」（该路由需付费、不接受免费额度）→ 按规则立即中止：未重试、未翻页，主通道命中 0 篇。替代通道（唯一可用）：WebSearch 限定 mp.weixin.qq.com（freshness=d2）共 10 次查询（A 规则 2 次、B 外资 2 次、C 技术 2 次、D 机房 2 次、E 通用 2 次），其中 8 次返回 0 结果；1 次（C 组）返回 2 篇 12-22 综合快讯（电力行业快讯、财经早报，均无主题专指项）；1 次（B 组）返回 1 篇东吴证券研报推广稿（含 QFII 重仓指数周涨跌表，与高频量化主题无关）。合格新增 0 条。各维度命中数：A 规则 0 条、B 外资 0 条、C 技术 0 条、D 机房 0 条、E 通用 0 条；五维本轮均为「样本不足」（替代通道近乎无返回），不得据此判定任一维度「无变化」。条数口径：主通道 1 次探针即 402、无返回数据 → 0 篇；替代通道共返回 3 篇（2 篇综合快讯无专指项、1 篇研报推广稿主题无关）→ 主题×时间双筛后合格 0 条；本轮 new: true 条目 0 条。不足 3 条，如实输出 0 条，未硬凑、未补旧文、未降低标准。窗口处理：窗口为 2026-12-21 20:28 ~ 2026-12-23 20:28；上一轮 ARTICLES 为空数组，无留存存量，本轮仍为空数组。去重：工作区与仓库内仍无 seen_titles.json，仅与 data.js 存量比对。窗口内条目：0 条。",
  "stats": {
    "hits": 0,
    "rawFresh": 0,
    "freshToday": 0,
    "seenFingerprints": 20624,
    "accounts": 0,
    "coreItems": 0,
    "extraItems": 0
  },
  "cats": [
    {
      "key": "rules",
      "label": "交易所规则调整",
      "desc": "异常交易认定 · 报撤单限制 · 实控关系账户 · 日内开仓 · 保证金与价格带宽"
    },
    {
      "key": "reg",
      "label": "监管动向与新规",
      "desc": "程序化交易报备 · 量化新规解读 · 接入规范"
    },
    {
      "key": "tech",
      "label": "技术与交易接入",
      "desc": "竞价/撮合系统 · 柜台 API · 行情接入 · 信创"
    },
    {
      "key": "infra",
      "label": "机房搬迁与线路",
      "desc": "托管机房迁移 · 局域网改广域网 · 时延基线"
    },
    {
      "key": "foreign",
      "label": "外资高频与做市",
      "desc": "外资准入 · 跨境参与 · QFI 品种 · 做市生态"
    }
  ],
  "keywords": [
    "程序化交易 新规",
    "实控关系 账户",
    "报撤单 限制",
    "异常交易 认定",
    "交易所 手续费 调整",
    "日内开仓 限制",
    "QFII 高频",
    "外资 独资 期货",
    "外资 量化 中国",
    "外资 券商 中国",
    "信创 交易所",
    "极速交易 系统",
    "交易所 竞价系统",
    "行情 接入",
    "柜台系统 升级",
    "低延时 交易",
    "托管 机房 迁移",
    "机房 搬迁 期货",
    "交易所 数据中心",
    "量化 新规"
  ]
};

/* nature: official=官方公告 / media=自媒体·非官方 / rumor=公众号推测·传闻 / vendor=厂商公告或宣传 / ref=参考资料 */
window.ARTICLES = [];
