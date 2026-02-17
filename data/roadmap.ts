import type { Roadmap } from "~/types/roadmap";

export const roadmap: Roadmap = {
  meta: {
    title: "Web3 以太坊学习路线",
    subtitle: "面向前端开发者，3-6 个月拿到远程 Web3 工作",
    target: "从概念入门到能独立完成完整 DApp，并具备面试能力",
    duration: "12-24 周"
  },
  phases: [
    {
      id: "phase-01",
      title: "阶段 1：Web3 基础与以太坊全景",
      duration: "第 1-2 周",
      goal: "建立区块链、以太坊与账户体系的完整心智模型",
      valueTips: [
        "能清晰解释账户/交易/Gas，为面试打基础",
        "能读区块浏览器，定位常见交易问题",
        "建立术语体系，沟通更顺畅"
      ],
      tasks: [
        {
          id: "p01-t01",
          title: "区块链基础",
          detail: "PoW/PoS、finality、fork、validator、区块结构"
        },
        {
          id: "p01-t02",
          title: "密码学基础",
          detail: "keccak256、Merkle Tree、ECDSA 签名、v/r/s"
        },
        {
          id: "p01-t03",
          title: "以太坊架构",
          detail: "Execution/Consensus、Geth/Nethermind、Lighthouse/Prysm"
        },
        {
          id: "p01-t04",
          title: "账户模型",
          detail: "EOA/合约账户、nonce、balance、code、storage"
        },
        {
          id: "p01-t05",
          title: "交易类型",
          detail: "Legacy/EIP-1559/EIP-2930、RLP 编码、chainId"
        },
        {
          id: "p01-t06",
          title: "交易生命周期",
          detail: "构造→签名→广播→mempool→打包→确认"
        },
        {
          id: "p01-t07",
          title: "Gas 与费用",
          detail: "base fee、priority fee、gas limit、intrinsic gas"
        },
        {
          id: "p01-t08",
          title: "常见网络与链 ID",
          detail: "Mainnet、Sepolia、Holesky、L2（Arbitrum/Optimism/Base）"
        },
        {
          id: "p01-t09",
          title: "RPC 与节点",
          detail: "JSON-RPC、Provider（Infura/Alchemy/QuickNode）、Archive Node"
        },
        {
          id: "p01-t10",
          title: "钱包与密钥管理",
          detail: "助记词、HD path、硬件钱包、签名安全"
        },
        {
          id: "p01-t11",
          title: "地址与编码",
          detail: "EIP-55 校验、hex/bytes、ENS、地址短写"
        },
        {
          id: "p01-t12",
          title: "区块浏览器与工具",
          detail: "Etherscan、Tenderly、Faucet、Gas Tracker"
        },
        {
          id: "p01-t13",
          title: "以太坊数据结构",
          detail: "state trie、receipt trie、log bloom、block header"
        },
        {
          id: "p01-t14",
          title: "去中心化存储",
          detail: "IPFS、Arweave、内容寻址、网关"
        },
        {
          id: "p01-t15",
          title: "Web3 生态角色",
          detail: "L1/L2、DeFi、NFT、DAO、Infra、Oracle"
        }
      ]
    },
    {
      id: "phase-02",
      title: "阶段 2：Solidity 与 EVM",
      duration: "第 3-6 周",
      goal: "能读写合约，理解存储与执行模型",
      valueTips: [
        "能读写中等复杂合约，胜任合约 take-home",
        "理解存储/ABI/低阶调用，避免常见坑",
        "具备安全模式意识与可维护性"
      ],
      tasks: [
        {
          id: "p02-t01",
          title: "Solidity 基础语法",
          detail: "pragma、SPDX、visibility、mutability、struct/enum"
        },
        {
          id: "p02-t02",
          title: "类型与数据结构",
          detail: "mapping、array、struct、bytes/string、fixed/ufixed"
        },
        {
          id: "p02-t03",
          title: "函数与修饰器",
          detail: "modifier、payable、view/pure、fallback/receive"
        },
        {
          id: "p02-t04",
          title: "存储布局",
          detail: "storage/memory/calldata、slot packing、布局冲突"
        },
        {
          id: "p02-t05",
          title: "事件与日志",
          detail: "event、indexed 设计、topics 与日志索引"
        },
        {
          id: "p02-t06",
          title: "错误处理",
          detail: "require/revert/assert、自定义 error、try/catch"
        },
        {
          id: "p02-t07",
          title: "继承与接口",
          detail: "interface、abstract、override、super"
        },
        {
          id: "p02-t08",
          title: "库与复用",
          detail: "library、using for、OpenZeppelin"
        },
        {
          id: "p02-t09",
          title: "合约创建",
          detail: "constructor、create/create2、factory pattern"
        },
        {
          id: "p02-t10",
          title: "ABI 与编码",
          detail: "ABI、function selector、abi.encode/decode、calldata"
        },
        {
          id: "p02-t11",
          title: "权限控制",
          detail: "Ownable、AccessControl、Role 设计、multisig"
        },
        {
          id: "p02-t12",
          title: "安全模式",
          detail: "ReentrancyGuard、Pausable、pull payment"
        },
        {
          id: "p02-t13",
          title: "可升级合约",
          detail: "Proxy、UUPS、Transparent、初始化"
        },
        {
          id: "p02-t14",
          title: "低阶调用",
          detail: "call/staticcall/delegatecall、返回值与回退"
        },
        {
          id: "p02-t15",
          title: "EVM 基础",
          detail: "opcode、stack/memory、gas 计费"
        },
        {
          id: "p02-t16",
          title: "Yul 与内联汇编",
          detail: "能读懂常见优化片段与用途"
        },
        {
          id: "p02-t17",
          title: "代码规范与文档",
          detail: "NatSpec、格式化、lint、可读性"
        }
      ]
    },
    {
      id: "phase-03",
      title: "阶段 3：开发工具链与测试",
      duration: "第 7-9 周",
      goal: "掌握硬核工具链，形成可复用的工程流程",
      valueTips: [
        "能搭建从测试到部署的工程链路",
        "会用分叉/测试保障质量",
        "具备性能与安全基础优化能力"
      ],
      tasks: [
        {
          id: "p03-t01",
          title: "Hardhat 工作流",
          detail: "脚手架、tasks、脚本、部署、插件生态"
        },
        {
          id: "p03-t02",
          title: "Foundry 工作流",
          detail: "forge/cast/anvil、脚本、测试与调试"
        },
        {
          id: "p03-t03",
          title: "合约测试",
          detail: "单元测试、模糊测试、分叉测试、invariant"
        },
        {
          id: "p03-t04",
          title: "主网分叉",
          detail: "anvil/hardhat fork、模拟真实资产与流动性"
        },
        {
          id: "p03-t05",
          title: "自动化部署",
          detail: "脚本化部署、环境变量、网络配置"
        },
        {
          id: "p03-t06",
          title: "合约验证",
          detail: "Etherscan/Blockscout verify、Sourcify"
        },
        {
          id: "p03-t07",
          title: "开源合约库",
          detail: "OpenZeppelin 使用与扩展、升级插件"
        },
        {
          id: "p03-t08",
          title: "调试与跟踪",
          detail: "console.log、trace、tenderly"
        },
        {
          id: "p03-t09",
          title: "Gas 优化",
          detail: "数据结构、packing、cache、unchecked"
        },
        {
          id: "p03-t10",
          title: "CI 与规范",
          detail: "lint、format、pre-commit、CI pipeline"
        },
        {
          id: "p03-t11",
          title: "测试覆盖率与报告",
          detail: "coverage、gas report、snapshot"
        },
        {
          id: "p03-t12",
          title: "部署与升级策略",
          detail: "代理升级、多签执行、timelock"
        },
        {
          id: "p03-t13",
          title: "安全工具链",
          detail: "Slither/Mythril、静态分析、审计清单"
        }
      ]
    },
    {
      id: "phase-04",
      title: "阶段 4：DApp 前端与以太坊交互",
      duration: "第 10-12 周",
      goal: "能做出完整前端交互体验，处理钱包与链上数据",
      valueTips: [
        "能完成钱包连接与链上读写",
        "具备交易 UX 设计与状态管理能力",
        "可独立交付 DApp 前端"
      ],
      tasks: [
        {
          id: "p04-t01",
          title: "以太坊前端库",
          detail: "ethers.js、viem、wagmi 基础"
        },
        {
          id: "p04-t02",
          title: "钱包连接",
          detail: "MetaMask、WalletConnect、连接状态管理"
        },
        {
          id: "p04-t03",
          title: "合约读写",
          detail: "read/write、事件订阅、错误处理"
        },
        {
          id: "p04-t04",
          title: "交易 UX",
          detail: "pending/confirmed、链切换、gas 估算"
        },
        {
          id: "p04-t05",
          title: "签名与登录",
          detail: "SIWE、签名挑战、session 管理"
        },
        {
          id: "p04-t06",
          title: "Typed Data 签名",
          detail: "EIP-712、permit、typed data 验证"
        },
        {
          id: "p04-t07",
          title: "数据索引",
          detail: "The Graph、Subgraph、GraphQL"
        },
        {
          id: "p04-t08",
          title: "链上数据展示",
          detail: "区块/交易/持仓/NFT、余额刷新"
        },
        {
          id: "p04-t09",
          title: "安全交互",
          detail: "防重放、防钓鱼提示、链接校验"
        },
        {
          id: "p04-t10",
          title: "多网络支持",
          detail: "多链配置、链上价格与汇率"
        },
        {
          id: "p04-t11",
          title: "性能与缓存",
          detail: "请求批处理、缓存、分页、SWR"
        },
        {
          id: "p04-t12",
          title: "错误与可观测",
          detail: "错误码、交易失败分析、Sentry"
        },
        {
          id: "p04-t13",
          title: "移动端与多钱包",
          detail: "WalletConnect v2、深链、账户切换"
        },
        {
          id: "p04-t14",
          title: "自建索引服务",
          detail: "Node/Express + 数据库、轮询/订阅、数据清洗"
        },
        {
          id: "p04-t15",
          title: "RPC 稳定性",
          detail: "限速、重试、WebSocket 订阅、批量请求"
        },
        {
          id: "p04-t16",
          title: "Relayer 与 Gasless",
          detail: "签名转发、Paymaster、交易代付"
        }
      ]
    },
    {
      id: "phase-05",
      title: "阶段 5：协议与行业专题",
      duration: "第 13-16 周",
      goal: "理解主流 Web3 产品与协议的技术栈",
      valueTips: [
        "理解协议模块与核心机制，面试更有深度",
        "能选择方向专精（DeFi/NFT/Infra）"
      ],
      tasks: [
        {
          id: "p05-t01",
          title: "ERC 标准",
          detail: "ERC-20、ERC-721、ERC-1155、ERC-4626"
        },
        {
          id: "p05-t02",
          title: "Permit 与授权",
          detail: "EIP-2612 permit、签名授权、gasless"
        },
        {
          id: "p05-t03",
          title: "DeFi 基础",
          detail: "AMM、DEX、借贷、收益、清算机制"
        },
        {
          id: "p05-t04",
          title: "稳定币与抵押",
          detail: "CDP、超额抵押、peg 机制"
        },
        {
          id: "p05-t05",
          title: "NFT 体系",
          detail: "元数据、版税、市场、铸造流程"
        },
        {
          id: "p05-t06",
          title: "DAO 模式",
          detail: "治理流程、投票、金库、多签"
        },
        {
          id: "p05-t07",
          title: "预言机",
          detail: "Chainlink、价格喂价、fallback"
        },
        {
          id: "p05-t08",
          title: "跨链与桥",
          detail: "桥的分类、信任模型、安全事件"
        },
        {
          id: "p05-t09",
          title: "L2 与 Rollup",
          detail: "Optimistic/ZK、存取款流程、挑战期"
        },
        {
          id: "p05-t10",
          title: "账户抽象",
          detail: "EIP-4337、Paymaster、Bundler"
        },
        {
          id: "p05-t11",
          title: "MEV 初识",
          detail: "MEV 类型、sandwich、Flashbots"
        },
        {
          id: "p05-t12",
          title: "质押与再质押",
          detail: "staking、LST、restaking、收益分配"
        },
        {
          id: "p05-t13",
          title: "Tokenomics",
          detail: "发行/解锁、激励设计、治理经济"
        },
        {
          id: "p05-t14",
          title: "基础设施方向",
          detail: "RPC/索引/监控/SDK，适合全栈与后端"
        }
      ]
    },
    {
      id: "phase-infra",
      title: "阶段 5.5：Infra 专精（可选）",
      duration: "第 15-18 周（可并行）",
      goal: "构建链上数据管线与稳定服务能力",
      valueTips: [
        "具备链上数据管线能力，适配 Infra/后端岗位",
        "更容易体现工程与稳定性能力",
        "作品集可长期复用"
      ],
      tasks: [
        {
          id: "p09-t01",
          title: "数据范围与事件清单",
          detail: "确定订阅事件、字段与延迟目标"
        },
        {
          id: "p09-t02",
          title: "事件订阅与重组处理",
          detail: "WebSocket + 轮询兜底、reorg 回滚"
        },
        {
          id: "p09-t03",
          title: "幂等入库与去重",
          detail: "唯一键、幂等写入、去重策略"
        },
        {
          id: "p09-t04",
          title: "RPC 稳定性策略",
          detail: "主备节点、限速、重试、缓存"
        },
        {
          id: "p09-t05",
          title: "索引与缓存",
          detail: "数据库索引、缓存层、分页策略"
        },
        {
          id: "p09-t06",
          title: "API / GraphQL 输出",
          detail: "查询接口、排序过滤、权限控制"
        },
        {
          id: "p09-t07",
          title: "监控与告警",
          detail: "延迟、失败率、健康检查、日志"
        },
        {
          id: "p09-t08",
          title: "成本与容量规划",
          detail: "存储成本、RPC 费用、扩容策略"
        },
        {
          id: "p09-t09",
          title: "部署与运维",
          detail: "Docker、CI/CD、环境隔离"
        }
      ]
    },
    {
      id: "phase-06",
      title: "阶段 6：安全与审计意识",
      duration: "第 17-18 周",
      goal: "理解常见漏洞并能建立安全开发流程",
      valueTips: [
        "能识别高频漏洞与风险点",
        "具备审计清单与安全思维",
        "面试可用真实案例说明"
      ],
      tasks: [
        {
          id: "p06-t01",
          title: "常见漏洞",
          detail: "重入、整数溢出、授权滥用"
        },
        {
          id: "p06-t02",
          title: "权限与治理风险",
          detail: "admin key、timelock、多签"
        },
        {
          id: "p06-t03",
          title: "闪电贷攻击",
          detail: "价格操纵、Oracle 滥用、套利"
        },
        {
          id: "p06-t04",
          title: "合约升级风险",
          detail: "存储冲突、初始化、权限"
        },
        {
          id: "p06-t05",
          title: "前端安全",
          detail: "钓鱼、防篡改、链接校验"
        },
        {
          id: "p06-t06",
          title: "审计流程",
          detail: "威胁建模、Review、修复"
        },
        {
          id: "p06-t07",
          title: "静态分析",
          detail: "Slither、Mythril、Foundry Fuzz"
        },
        {
          id: "p06-t08",
          title: "漏洞赏金",
          detail: "Immunefi 流程与报告结构"
        },
        {
          id: "p06-t09",
          title: "前置交易与 MEV",
          detail: "frontrun、sandwich、TOD 风险"
        },
        {
          id: "p06-t10",
          title: "随机数与时间",
          detail: "block.timestamp、VRF、链下随机"
        },
        {
          id: "p06-t11",
          title: "DoS 与 Gas griefing",
          detail: "循环、外部调用、gas limit"
        },
        {
          id: "p06-t12",
          title: "安全清单",
          detail: "审计 checklist、上线前自检"
        },
        {
          id: "p06-t13",
          title: "外部调用失败处理",
          detail: "返回值检查、try/catch、错误传播"
        },
        {
          id: "p06-t14",
          title: "Oracle 时效性",
          detail: "更新频率、滞后风险、fallback 机制"
        },
        {
          id: "p06-t15",
          title: "授权与签名安全",
          detail: "approve/permit、allowance 管理与撤销"
        }
      ]
    },
    {
      id: "phase-07",
      title: "阶段 7：项目实战",
      duration: "第 19-22 周",
      goal: "用 2-3 个完整项目建立作品集",
      valueTips: [
        "形成 2-3 个可展示项目",
        "具备完整交付与迭代能力",
        "可输出演示与文档"
      ],
      tasks: [
        {
          id: "p07-t01",
          title: "项目 1：代币 + 空投系统",
          detail: "ERC-20 + 白名单 + Merkle 空投"
        },
        {
          id: "p07-t02",
          title: "项目 2：NFT 铸造平台",
          detail: "盲盒/白名单/批量铸造"
        },
        {
          id: "p07-t03",
          title: "项目 3：Mini DeFi",
          detail: "简单 AMM 或借贷原型"
        },
        {
          id: "p07-t04",
          title: "需求与架构",
          detail: "业务流程图、模块拆分、里程碑、风险清单"
        },
        {
          id: "p07-t05",
          title: "测试计划",
          detail: "核心路径 + 边界场景 + 安全测试"
        },
        {
          id: "p07-t06",
          title: "项目部署",
          detail: "主网或 L2、前端部署、域名"
        },
        {
          id: "p07-t07",
          title: "开源与文档",
          detail: "README、架构图、Demo 视频"
        },
        {
          id: "p07-t08",
          title: "链上数据看板",
          detail: "Subgraph + 前端 Dashboard"
        },
        {
          id: "p07-t09",
          title: "可观测与监控",
          detail: "事件告警、交易失败追踪"
        },
        {
          id: "p07-t10",
          title: "ABI 与接口对齐",
          detail: "前后端 ABI 版本管理、变更记录"
        },
        {
          id: "p07-t11",
          title: "主网发布流程",
          detail: "验证、权限移交、公告、应急预案"
        }
      ]
    },
    {
      id: "phase-08",
      title: "阶段 8：面试与远程工作准备",
      duration: "第 23-24 周",
      goal: "完善简历、作品集与面试能力",
      valueTips: [
        "完成求职材料与英语准备",
        "形成面试答案模板与项目叙述",
        "提高远程协作可信度"
      ],
      tasks: [
        {
          id: "p08-t01",
          title: "简历与作品集",
          detail: "突出链上项目、职责与成果"
        },
        {
          id: "p08-t02",
          title: "技术面准备",
          detail: "Solidity、EVM、前端交互、系统设计"
        },
        {
          id: "p08-t03",
          title: "Take-home 题",
          detail: "模拟常见 DApp 任务"
        },
        {
          id: "p08-t04",
          title: "安全题",
          detail: "常见漏洞识别与修复"
        },
        {
          id: "p08-t05",
          title: "远程协作",
          detail: "英语沟通、异步协作、写作"
        },
        {
          id: "p08-t06",
          title: "求职渠道",
          detail: "项目方、DAO、Web3 招聘平台"
        },
        {
          id: "p08-t07",
          title: "开源贡献",
          detail: "PR/Issue、文档贡献、社区协作"
        },
        {
          id: "p08-t08",
          title: "面试复盘",
          detail: "整理错题与项目讲解脚本"
        },
        {
          id: "p08-t09",
          title: "方向专精",
          detail: "建议聚焦 Infra/数据管道方向"
        }
      ]
    }
  ]
};
