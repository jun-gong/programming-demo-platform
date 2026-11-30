// 演示 6：递归求阶乘 —— 基线条件 + 递归步骤，调用栈逐层展开再逐层返回
const baseNodes = [
  { id: 'f4', label: '阶乘(4)', x: 250, y: 20 },
  { id: 'f3', label: '阶乘(3)', x: 185, y: 100 },
  { id: 'f2', label: '阶乘(2)', x: 120, y: 180 },
  { id: 'f1', label: '阶乘(1)', x: 55, y: 260 }
]

function nodes(states = {}, values = {}) {
  return baseNodes.map(n => ({
    ...n,
    state: states[n.id] || 'pending',
    value: values[n.id]
  }))
}

export default {
  id: 'recursion',
  chapter: '函数与递归',
  title: '递归求阶乘：展开与回溯',
  concepts: ['递归', '基线条件', '调用栈'],
  pseudocode: [
    '函数 阶乘(n)',
    '    若 n ≤ 1 则',
    '        返回 1',
    '    否则',
    '        返回 n × 阶乘(n-1)',
    '输出 阶乘(4)'
  ],
  languages: {
    c: [
      'int fact(int n) {',
      '    if (n <= 1) {',
      '        return 1;',
      '    } else {',
      '        return n * fact(n - 1);',
      '    }',
      '}',
      'printf("%d", fact(4));'
    ],
    python: [
      'def fact(n):',
      '    if n <= 1:',
      '        return 1',
      '    else:',
      '        return n * fact(n - 1)',
      'print(fact(4))'
    ]
  },
  lineMap: {
    pseudo: [0, 1, 2, 3, 4, 5],
    c: [0, 1, 2, 3, 4, 7],
    python: [0, 1, 2, 3, 4, 5]
  },
  steps: [
    {
      line: null,
      vars: { n: 4 },
      viz: { type: 'recursion', nodes: nodes(), active: 'f4', stack: ['阶乘(4)'], result: null },
      narration: '目标是求 4!。调用 阶乘(4) 后，先检查是否满足基线条件。',
      log: '调用 阶乘(4)'
    },
    {
      line: 1,
      vars: { n: 4 },
      viz: { type: 'recursion', nodes: nodes({ f4: 'active' }), active: 'f4', stack: ['阶乘(4)'], result: null },
      narration: 'n = 4 > 1，不满足基线条件，进入递归分支。',
      log: '4 ≤ 1 → 假'
    },
    {
      line: 4,
      vars: { n: 3 },
      viz: {
        type: 'recursion',
        nodes: nodes({ f4: 'waiting', f3: 'active' }),
        active: 'f3', stack: ['阶乘(4)', '阶乘(3)'], result: null
      },
      narration: '调用 阶乘(3)：阶乘(4) 暂停等待，新栈帧入栈，问题规模缩小 1。',
      log: '调用 阶乘(3)'
    },
    {
      line: 1,
      vars: { n: 3 },
      viz: {
        type: 'recursion',
        nodes: nodes({ f4: 'waiting', f3: 'active' }),
        active: 'f3', stack: ['阶乘(4)', '阶乘(3)'], result: null
      },
      narration: 'n = 3 > 1，继续递归。每层都在做同样的判断。',
      log: '3 ≤ 1 → 假'
    },
    {
      line: 4,
      vars: { n: 2 },
      viz: {
        type: 'recursion',
        nodes: nodes({ f4: 'waiting', f3: 'waiting', f2: 'active' }),
        active: 'f2', stack: ['阶乘(4)', '阶乘(3)', '阶乘(2)'], result: null
      },
      narration: '继续调用 阶乘(2)，栈深度变为 3。',
      log: '调用 阶乘(2)'
    },
    {
      line: 1,
      vars: { n: 2 },
      viz: {
        type: 'recursion',
        nodes: nodes({ f4: 'waiting', f3: 'waiting', f2: 'active' }),
        active: 'f2', stack: ['阶乘(4)', '阶乘(3)', '阶乘(2)'], result: null
      },
      narration: 'n = 2 > 1，还要再递归一层。',
      log: '2 ≤ 1 → 假'
    },
    {
      line: 4,
      vars: { n: 1 },
      viz: {
        type: 'recursion',
        nodes: nodes({ f4: 'waiting', f3: 'waiting', f2: 'waiting', f1: 'active' }),
        active: 'f1', stack: ['阶乘(4)', '阶乘(3)', '阶乘(2)', '阶乘(1)'], result: null
      },
      narration: '调用 阶乘(1)，递归树到达最底层。',
      log: '调用 阶乘(1)'
    },
    {
      line: 2,
      vars: { n: 1 },
      viz: {
        type: 'recursion',
        nodes: nodes({ f4: 'waiting', f3: 'waiting', f2: 'waiting', f1: 'done' }, { f1: 1 }),
        active: 'f1', stack: ['阶乘(4)', '阶乘(3)', '阶乘(2)', '阶乘(1)'], result: null
      },
      narration: 'n = 1 ≤ 1，命中基线条件：直接返回 1，不再调用自身。递归开始回溯。',
      log: '基线条件：返回 1'
    },
    {
      line: 4,
      vars: { n: 2 },
      viz: {
        type: 'recursion',
        nodes: nodes({ f4: 'waiting', f3: 'waiting', f2: 'done' }, { f1: 1, f2: 2 }),
        active: 'f2', stack: ['阶乘(4)', '阶乘(3)', '阶乘(2)'], result: null
      },
      narration: '阶乘(2) 收到子结果 1，计算 2 × 1 = 2，返回。',
      log: '阶乘(2) 返回 2'
    },
    {
      line: 4,
      vars: { n: 3 },
      viz: {
        type: 'recursion',
        nodes: nodes({ f4: 'waiting', f3: 'done' }, { f1: 1, f2: 2, f3: 6 }),
        active: 'f3', stack: ['阶乘(4)', '阶乘(3)'], result: null
      },
      narration: '阶乘(3) 收到 2，计算 3 × 2 = 6，返回。',
      log: '阶乘(3) 返回 6'
    },
    {
      line: 4,
      vars: { n: 4 },
      viz: {
        type: 'recursion',
        nodes: nodes({ f4: 'done' }, { f1: 1, f2: 2, f3: 6, f4: 24 }),
        active: 'f4', stack: ['阶乘(4)'], result: null
      },
      narration: '阶乘(4) 收到 6，计算 4 × 6 = 24，返回。所有栈帧依次弹出。',
      log: '阶乘(4) 返回 24'
    },
    {
      line: 5,
      vars: { n: 4 },
      viz: {
        type: 'recursion',
        nodes: nodes({}, { f1: 1, f2: 2, f3: 6, f4: 24 }),
        active: 'f4', stack: [], result: 24
      },
      narration: '输出 阶乘(4) = 24。',
      log: '输出: 24'
    },
    {
      line: null,
      vars: { n: 4 },
      viz: {
        type: 'recursion',
        nodes: nodes({}, { f1: 1, f2: 2, f3: 6, f4: 24 }),
        active: null, stack: [], result: 24
      },
      narration: '递归两要素：基线条件让递归停止；递归步骤让问题规模缩小并调用自身。',
      log: '结束'
    }
  ]
}
