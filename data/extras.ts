import type {
  ResourceSection,
  ProjectTemplate,
  InterviewSection,
  JobChecklistGroup,
  SalaryOutlook
} from "~/types/content";

export const resourceSections: ResourceSection[] = [
  {
    id: "res-foundation",
    title: "基础与以太坊生态",
    description: "优先阅读官方文档与权威资料，建立可靠概念框架。",
    items: [
      {
        id: "res-eth",
        title: "Ethereum.org 开发者文档",
        url: "https://ethereum.org/en/developers/",
        summary: "以太坊开发者官方入口，覆盖账户、EVM、网络、教程。",
        tags: ["官方", "入门", "生态"]
      },
      {
        id: "res-eth-whitepaper",
        title: "Ethereum Whitepaper",
        url: "https://ethereum.org/en/whitepaper/",
        summary: "理解以太坊设计目标与核心机制。",
        tags: ["理论", "必读"]
      },
      {
        id: "res-eth-glossary",
        title: "Ethereum Glossary",
        url: "https://ethereum.org/en/glossary/",
        summary: "常用术语速查，适合快速补概念。",
        tags: ["术语", "速查"]
      },
      {
        id: "res-evm",
        title: "EVM 说明",
        url: "https://ethereum.org/en/developers/docs/evm/",
        summary: "EVM 概览、执行模型、Gas 机制。",
        tags: ["EVM", "基础"]
      }
    ]
  },
  {
    id: "res-solidity",
    title: "Solidity 与合约开发",
    description: "紧跟语言标准与成熟合约库。",
    items: [
      {
        id: "res-solidity-docs",
        title: "Solidity 官方文档",
        url: "https://docs.soliditylang.org/",
        summary: "语法、类型、存储布局、最佳实践。",
        tags: ["官方", "Solidity"]
      },
      {
        id: "res-solidity-security",
        title: "Solidity Security Considerations",
        url: "https://docs.soliditylang.org/en/latest/security-considerations.html",
        summary: "官方安全注意事项与常见坑。",
        tags: ["安全", "官方"]
      },
      {
        id: "res-oz",
        title: "OpenZeppelin Contracts",
        url: "https://docs.openzeppelin.com/contracts/",
        summary: "可复用合约库，权限、升级、代币标准。",
        tags: ["标准库", "安全"]
      },
      {
        id: "res-oz-upgrades",
        title: "OpenZeppelin Upgrades",
        url: "https://docs.openzeppelin.com/upgrades/",
        summary: "代理模式与升级流程最佳实践。",
        tags: ["升级", "代理"]
      }
    ]
  },
  {
    id: "res-tooling",
    title: "工具链与测试",
    description: "选择一种主力工具链 + 一种备选工具链。",
    items: [
      {
        id: "res-hardhat",
        title: "Hardhat 文档",
        url: "https://hardhat.org/docs",
        summary: "合约编译、部署、测试、插件生态。",
        tags: ["Hardhat", "测试"]
      },
      {
        id: "res-foundry",
        title: "Foundry Book",
        url: "https://book.getfoundry.sh/",
        summary: "Forge/Cast/Anvil 的完整教程。",
        tags: ["Foundry", "高性能"]
      },
      {
        id: "res-tenderly",
        title: "Tenderly 文档",
        url: "https://docs.tenderly.co/",
        summary: "调试、模拟与监控交易。",
        tags: ["调试", "监控"]
      },
      {
        id: "res-slither",
        title: "Slither 文档",
        url: "https://github.com/crytic/slither",
        summary: "静态分析与漏洞检测工具。",
        tags: ["安全", "静态分析"]
      }
    ]
  },
  {
    id: "res-frontend",
    title: "前端与钱包交互",
    description: "围绕主流前端库与钱包标准。",
    items: [
      {
        id: "res-ethers",
        title: "Ethers.js 文档",
        url: "https://docs.ethers.org/",
        summary: "以太坊 JS SDK，合约调用、签名、事件订阅。",
        tags: ["前端", "SDK"]
      },
      {
        id: "res-viem",
        title: "Viem 文档",
        url: "https://viem.sh/",
        summary: "类型安全的以太坊 TS SDK。",
        tags: ["前端", "TS"]
      },
      {
        id: "res-wagmi",
        title: "Wagmi 文档",
        url: "https://wagmi.sh/",
        summary: "钱包连接与交互 hooks 生态。",
        tags: ["钱包", "hooks"]
      },
      {
        id: "res-walletconnect",
        title: "WalletConnect 文档",
        url: "https://docs.walletconnect.com/",
        summary: "移动端与多钱包连接标准。",
        tags: ["钱包", "移动端"]
      }
    ]
  },
  {
    id: "res-protocols",
    title: "协议与专题",
    description: "用官方或主流实践文档理解协议设计。",
    items: [
      {
        id: "res-erc",
        title: "ERC 标准目录",
        url: "https://eips.ethereum.org/erc",
        summary: "所有 ERC 标准与草案集合。",
        tags: ["标准", "ERC"]
      },
      {
        id: "res-4337",
        title: "EIP-4337 账户抽象",
        url: "https://eips.ethereum.org/EIPS/eip-4337",
        summary: "账户抽象与 bundler 机制。",
        tags: ["AA", "EIP"]
      },
      {
        id: "res-graph",
        title: "The Graph 文档",
        url: "https://thegraph.com/docs/",
        summary: "链上数据索引与 Subgraph 开发。",
        tags: ["数据", "索引"]
      },
      {
        id: "res-chainlink",
        title: "Chainlink 文档",
        url: "https://docs.chain.link/",
        summary: "预言机与价格喂价集成。",
        tags: ["预言机", "DeFi"]
      },
      {
        id: "res-uniswap",
        title: "Uniswap 文档",
        url: "https://docs.uniswap.org/",
        summary: "AMM 机制与集成指南。",
        tags: ["AMM", "DEX"]
      }
    ]
  },
  {
    id: "res-infra",
    title: "Infra / 数据管道方向",
    description: "适合后端 + 前端背景，强调链上数据处理与服务稳定性。",
    items: [
      {
        id: "res-alchemy",
        title: "Alchemy Docs",
        url: "https://docs.alchemy.com/",
        summary: "RPC、事件订阅、NFT/API 生态与索引能力。",
        tags: ["RPC", "数据"]
      },
      {
        id: "res-quicknode",
        title: "QuickNode Docs",
        url: "https://www.quicknode.com/docs",
        summary: "RPC、streams、数据产品与基础设施文档。",
        tags: ["RPC", "Infra"]
      },
      {
        id: "res-etherscan-api",
        title: "Etherscan API",
        url: "https://docs.etherscan.io/",
        summary: "交易/合约/事件查询接口。",
        tags: ["API", "数据"]
      },
      {
        id: "res-substreams",
        title: "Substreams 文档",
        url: "https://substreams.streamingfast.io/",
        summary: "高性能链上数据流处理。",
        tags: ["数据", "流处理"]
      }
    ]
  },
  {
    id: "res-security",
    title: "安全与审计资源",
    description: "建立安全意识并通过练习加深理解。",
    items: [
      {
        id: "res-swc",
        title: "SWC Registry",
        url: "https://swcregistry.io/",
        summary: "智能合约漏洞分类与案例。",
        tags: ["安全", "漏洞"]
      },
      {
        id: "res-ethernaut",
        title: "Ethernaut",
        url: "https://ethernaut.openzeppelin.com/",
        summary: "通过闯关学习常见漏洞。",
        tags: ["练习", "安全"]
      },
      {
        id: "res-cry-secure",
        title: "Building Secure Contracts",
        url: "https://github.com/crytic/building-secure-contracts",
        summary: "Trail of Bits 出品的安全实践资料。",
        tags: ["安全", "实践"]
      }
    ]
  },
  {
    id: "res-jobs",
    title: "求职与远程协作",
    description: "聚焦远程工作平台与社区。",
    items: [
      {
        id: "res-cryptojobs",
        title: "CryptoJobsList",
        url: "https://cryptojobslist.com/",
        summary: "Web3 远程职位聚合。",
        tags: ["招聘", "远程"]
      },
      {
        id: "res-web3jobs",
        title: "web3.career",
        url: "https://web3.career/",
        summary: "Web3 全职与远程岗位。",
        tags: ["招聘", "精选"]
      },
      {
        id: "res-guild",
        title: "Developer DAO / build 社区",
        url: "https://www.developerdao.com/",
        summary: "找项目机会与社区协作。",
        tags: ["社区", "协作"]
      }
    ]
  }
];

export const salaryOutlook: SalaryOutlook = {
  updated: "2026-02",
  currency: "USD/year",
  roleRanges: [
    {
      id: "sal-remote-blockchain",
      role: "Blockchain Developer（Remote）",
      avg: "$217.5k",
      min: "$190k",
      max: "$245k"
    },
    {
      id: "sal-sol",
      role: "Solidity Developer",
      avg: "$150k",
      min: "$65k",
      max: "$257k"
    },
    {
      id: "sal-startup-remote",
      role: "Blockchain/Crypto Startup（Remote）",
      avg: "$87.25k",
      min: "$55k",
      max: "$130k"
    }
  ],
  targets: [
    {
      id: "target-entry",
      title: "入门/转岗期",
      range: "$70k-$110k",
      note: "偏初级 Web3 开发者区间"
    },
    {
      id: "target-solid",
      title: "完成 2-3 项目 + DApp 能力",
      range: "$110k-$160k",
      note: "偏中级 Web3 工程师区间"
    },
    {
      id: "target-infra",
      title: "Infra 专精 + 稳定交付",
      range: "$160k-$220k",
      note: "偏高级 Web3 工程师区间"
    }
  ],
  remoteSignals: [
    {
      id: "remote-builtin",
      title: "Built In 远程参考",
      detail: "Remote Blockchain Developer 平均 $217.5k，区间 $190k-$245k"
    },
    {
      id: "remote-wellfound",
      title: "Wellfound 远程创业公司",
      detail: "平均 $87.25k，区间 $55k-$130k；Top of market $130k-$285k"
    },
    {
      id: "remote-web3career",
      title: "Web3.career 参考",
      detail: "Solidity Developer 平均 $150k，区间 $65k-$257k"
    }
  ],
  notes: [
    "薪资受地区、远程范围、经验与作品集影响较大",
    "部分岗位含 Token/Bonus，不在基础薪资中",
    "数据来自公开招聘/薪资平台，仅供激励与参考"
  ],
  sources: ["Built In", "Wellfound", "Web3.career", "Hire in Web3"]
};

export const projectTemplates: ProjectTemplate[] = [
  {
    id: "proj-airdrop",
    title: "代币 + 空投系统",
    level: "进阶",
    goal: "实现 ERC-20 + Merkle 空投 + 前端领取",
    stack: ["Solidity", "Hardhat/Foundry", "Nuxt", "ethers/viem"],
    features: [
      "ERC-20 代币合约 + Mint 权限",
      "Merkle Tree 白名单生成与验证",
      "空投领取合约（claim / proof / amount）",
      "前端一键查询资格 + 领取进度",
      "交易状态提示与错误处理"
    ],
    deliverables: [
      "合约与测试代码",
      "前端 DApp 页面",
      "部署脚本 + 验证记录",
      "演示视频 + 文档"
    ]
  },
  {
    id: "proj-nft",
    title: "NFT 铸造平台",
    level: "进阶",
    goal: "支持白名单/盲盒/批量铸造",
    stack: ["Solidity", "OpenZeppelin", "Nuxt", "IPFS"],
    features: [
      "ERC-721/1155 合约与元数据",
      "白名单与预售阶段",
      "盲盒揭示机制",
      "多钱包批量铸造",
      "前端展示与交易历史"
    ],
    deliverables: [
      "合约、测试、部署",
      "前端铸造与展示页面",
      "元数据与 IPFS 上传脚本",
      "部署记录与说明"
    ]
  },
  {
    id: "proj-defi",
    title: "Mini DeFi（AMM 或借贷）",
    level: "挑战",
    goal: "模拟核心逻辑 + 前端交互",
    stack: ["Solidity", "Foundry", "Nuxt", "The Graph"],
    features: [
      "AMM 池或借贷核心合约",
      "LP 份额计算与收益展示",
      "手续费与滑点提示",
      "前端图表与池子数据",
      "分叉主网测试"
    ],
    deliverables: [
      "合约与测试（含分叉测试）",
      "前端交互与数据面板",
      "Subgraph 或索引方案",
      "风险说明与限制"
    ]
  },
  {
    id: "proj-infra",
    title: "链上数据管线 + Dashboard",
    level: "方向专精",
    goal: "打造可复用的事件订阅与数据展示系统",
    stack: ["Solidity", "Node/Java", "PostgreSQL", "Nuxt", "The Graph/Streams"],
    features: [
      "事件订阅（WebSocket + 轮询兜底）",
      "数据清洗与入库（块/交易/事件）",
      "API/GraphQL 服务输出",
      "前端 Dashboard 展示与告警",
      "RPC 限速与重试策略"
    ],
    tasks: [
      "定义数据范围与事件清单（合约/区块/交易）",
      "选择 RPC 与容灾策略（主/备节点）",
      "实现事件订阅（WS + polling 兜底）",
      "设计数据库 schema 与索引（幂等写入）",
      "实现数据清洗、回滚与重组处理",
      "输出 API/GraphQL 服务",
      "接入监控与告警（失败率/延迟）",
      "Dashboard 设计与前端展示"
    ],
    deliverables: [
      "数据采集服务代码",
      "数据库 Schema 与迁移脚本",
      "Dashboard 前端",
      "部署与监控说明"
    ]
  }
];

export const interviewBank: InterviewSection[] = [
  {
    id: "int-solidity",
    title: "Solidity 与合约",
    questions: [
      "storage / memory / calldata 的区别与使用场景？",
      "为什么要用自定义 error？它和 revert string 的 gas 区别？",
      "如何设计可升级合约的初始化流程？",
      "如何避免重入攻击？checks-effects-interactions 的核心点？",
      "delegatecall 的用途与风险？"
    ]
  },
  {
    id: "int-evm",
    title: "EVM 与执行模型",
    questions: [
      "EIP-1559 的 Base Fee 与 Priority Fee 作用？",
      "gas limit 与 gas price 的关系？",
      "如何估算合约调用 gas，如何优化？",
      "交易进入区块的流程？nonce 如何影响？",
      "事件日志与链上状态的差别？"
    ]
  },
  {
    id: "int-frontend",
    title: "前端与钱包交互",
    questions: [
      "钱包连接失败常见原因与处理方案？",
      "如何处理用户切链/换账户的状态同步？",
      "如何设计交易状态提示（pending/confirmed/failed）？",
      "如何防止钓鱼与恶意签名？",
      "如何做链上数据缓存与刷新策略？"
    ]
  },
  {
    id: "int-security",
    title: "安全与审计意识",
    questions: [
      "常见漏洞：重入、整数溢出、授权滥用的案例？",
      "Oracle 价格操纵如何发生？如何缓解？",
      "代理升级中存储冲突为什么危险？",
      "如何做权限管理与 key 风险控制？",
      "Slither/Foundry fuzz 的基本使用场景？"
    ]
  },
  {
    id: "int-infra",
    title: "Infra / 数据管线",
    questions: [
      "如何做事件订阅与幂等处理？",
      "链重组（reorg）对数据管线的影响与处理？",
      "RPC 限速与失败重试策略怎么设计？",
      "何时用 The Graph，何时自建索引？",
      "事件入库的 schema 与索引如何设计？",
      "如何保证数据延迟与一致性的平衡？"
    ]
  },
  {
    id: "int-system",
    title: "系统设计与项目实践",
    questions: [
      "设计一个支持白名单的 NFT Mint 平台？",
      "如何把链上数据做成前端实时 dashboard？",
      "如何处理高并发领取空投的用户体验？",
      "前端 + 合约 + 索引服务的架构如何拆分？",
      "如何为 DApp 设计可观测性与错误追踪？"
    ]
  },
  {
    id: "int-behavior",
    title: "行为面与远程协作",
    questions: [
      "描述一次你在远程协作中解决冲突的经历。",
      "你如何拆解模糊需求并推进交付？",
      "如何在跨时区协作中做进度同步？",
      "你如何保证文档与代码同步更新？",
      "举例你最近一个区块链项目的关键决策。"
    ]
  }
];

export const jobChecklist: JobChecklistGroup[] = [
  {
    id: "job-materials",
    title: "简历与作品集",
    items: [
      "整理 2-3 个完整 DApp 项目（含部署链接）",
      "每个项目写清角色、贡献、技术栈与指标",
      "准备 3-5 个架构图/流程图（合约/前端/索引）",
      "英文简历与英文 GitHub README"
    ]
  },
  {
    id: "job-profile",
    title: "线上形象与渠道",
    items: [
      "GitHub 置顶项目与完善 README",
      "整理技术博客或学习笔记合集",
      "加入 Web3 社区（Discord/Telegram）",
      "建立远程求职表格并持续跟进"
    ]
  },
  {
    id: "job-interview",
    title: "面试与笔试准备",
    items: [
      "准备 Solidity + EVM 高频题",
      "模拟 1 次 DApp take-home 作业",
      "复盘项目中的安全/优化点",
      "准备 5 分钟英文项目介绍"
    ]
  },
  {
    id: "job-remote",
    title: "远程工作能力",
    items: [
      "熟悉异步沟通（写清需求、状态、结论）",
      "能在 GitHub Issue/PR 中完整描述变更",
      "建立每周工作复盘与下周计划",
      "准备 2-3 个你愿意长期深耕的方向"
    ]
  }
];
