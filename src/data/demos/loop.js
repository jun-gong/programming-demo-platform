// 演示 3：循环累加 —— 计数器、累加器、循环不变式
export default {
  id: 'loop',
  chapter: '循环结构',
  title: '循环累加：1 + 2 + … + n',
  concepts: ['循环变量', '累加器', '循环不变式'],
  pseudocode: [
    'n ← 5',
    'sum ← 0',
    'for i ← 1 to n',
    '    sum ← sum + i',
    '输出 sum'
  ],
  languages: {
    c: [
      'int n = 5;',
      'int sum = 0;',
      'for (int i = 1; i <= n; i++) {',
      '    sum = sum + i;',
      '}',
      'printf("%d", sum);'
    ],
    python: [
      'n = 5',
      'sum = 0',
      'for i in range(1, n + 1):',
      '    sum = sum + i',
      'print(sum)'
    ]
  },
  lineMap: {
    pseudo: [0, 1, 2, 3, 4],
    c: [0, 1, 2, 3, 5], // C 的 for 语句块多了一行右大括号
    python: [0, 1, 2, 3, 4]
  },
  steps: [
    {
      line: null,
      vars: { n: 5 },
      viz: { type: 'loop', n: 5, i: null, sum: null, rows: [] },
      narration: '目标：求 1 到 5 的和。先确定循环次数 n = 5，再把累加器准备好。',
      log: '准备求和 1+2+3+4+5'
    },
    {
      line: 1,
      vars: { n: 5, sum: 0 },
      viz: { type: 'loop', n: 5, i: null, sum: 0, rows: [] },
      narration: 'sum ← 0：累加器必须从 0 开始，否则结果会多出一个初始值。',
      log: 'sum ← 0'
    },
    {
      line: 3,
      vars: { n: 5, i: 1, sum: 1 },
      viz: {
        type: 'loop', n: 5, i: 1, sum: 1,
        rows: [{ i: 1, before: 0, after: 1 }]
      },
      narration: '第 1 次循环：i = 1，sum ← 0 + 1 = 1。注意 i 由循环自动更新。',
      log: 'sum ← 0 + 1 = 1'
    },
    {
      line: 3,
      vars: { n: 5, i: 2, sum: 3 },
      viz: {
        type: 'loop', n: 5, i: 2, sum: 3,
        rows: [{ i: 1, before: 0, after: 1 }, { i: 2, before: 1, after: 3 }]
      },
      narration: '第 2 次循环：i 自增为 2，sum ← 1 + 2 = 3。',
      log: 'sum ← 1 + 2 = 3'
    },
    {
      line: 3,
      vars: { n: 5, i: 3, sum: 6 },
      viz: {
        type: 'loop', n: 5, i: 3, sum: 6,
        rows: [
          { i: 1, before: 0, after: 1 }, { i: 2, before: 1, after: 3 },
          { i: 3, before: 3, after: 6 }
        ]
      },
      narration: '第 3 次循环：sum ← 3 + 3 = 6。每一轮都把新的 i 加到旧的 sum 上。',
      log: 'sum ← 3 + 3 = 6'
    },
    {
      line: 3,
      vars: { n: 5, i: 4, sum: 10 },
      viz: {
        type: 'loop', n: 5, i: 4, sum: 10,
        rows: [
          { i: 1, before: 0, after: 1 }, { i: 2, before: 1, after: 3 },
          { i: 3, before: 3, after: 6 }, { i: 4, before: 6, after: 10 }
        ]
      },
      narration: '第 4 次循环：sum ← 6 + 4 = 10。',
      log: 'sum ← 6 + 4 = 10'
    },
    {
      line: 3,
      vars: { n: 5, i: 5, sum: 15 },
      viz: {
        type: 'loop', n: 5, i: 5, sum: 15,
        rows: [
          { i: 1, before: 0, after: 1 }, { i: 2, before: 1, after: 3 },
          { i: 3, before: 3, after: 6 }, { i: 4, before: 6, after: 10 },
          { i: 5, before: 10, after: 15 }
        ]
      },
      narration: '第 5 次循环：sum ← 10 + 5 = 15。这是最后一轮循环体。',
      log: 'sum ← 10 + 5 = 15'
    },
    {
      line: 2,
      vars: { n: 5, i: 6, sum: 15 },
      viz: {
        type: 'loop', n: 5, i: 6, sum: 15,
        rows: [
          { i: 1, before: 0, after: 1 }, { i: 2, before: 1, after: 3 },
          { i: 3, before: 3, after: 6 }, { i: 4, before: 6, after: 10 },
          { i: 5, before: 10, after: 15 }
        ]
      },
      narration: 'i 自增到 6，条件 i ≤ n 不再成立，循环结束。循环体恰好执行了 n = 5 次。',
      log: 'i=6 > n=5 → 退出循环'
    },
    {
      line: 4,
      vars: { n: 5, i: 6, sum: 15 },
      viz: {
        type: 'loop', n: 5, i: 6, sum: 15,
        rows: [
          { i: 1, before: 0, after: 1 }, { i: 2, before: 1, after: 3 },
          { i: 3, before: 3, after: 6 }, { i: 4, before: 6, after: 10 },
          { i: 5, before: 10, after: 15 }
        ]
      },
      narration: '输出 sum = 15，正是 1+2+3+4+5 的结果。',
      log: '输出: 15'
    },
    {
      line: null,
      vars: { n: 5, i: 6, sum: 15 },
      viz: {
        type: 'loop', n: 5, i: 6, sum: 15,
        rows: [
          { i: 1, before: 0, after: 1 }, { i: 2, before: 1, after: 3 },
          { i: 3, before: 3, after: 6 }, { i: 4, before: 6, after: 10 },
          { i: 5, before: 10, after: 15 }
        ]
      },
      narration: '循环三要素：初始化（i←1）、条件（i≤n）、更新（i←i+1）。缺一不可。',
      log: '结束'
    }
  ]
}
