// 演示：循环常见错误 —— 死循环（循环变量不更新）与差一错误（上界写错）
function step(line, vars, opts) {
  return {
    line,
    vars,
    viz: {
      type: 'loop',
      n: opts.n ?? 3,
      i: opts.i ?? null,
      sum: opts.sum ?? null,
      rows: opts.rows || [],
      warning: opts.warning || '',
      danger: !!opts.danger
    },
    narration: opts.narration,
    log: opts.log
  }
}

export default {
  id: 'loopPitfalls',
  chapter: '循环结构',
  title: '循环常见错误：死循环与差一错误',
  concepts: ['死循环', '循环变量', '差一错误'],
  pseudocode: [
    'n ← 3',
    'i ← 1',
    'sum ← 0',
    '当 i ≤ n 时',
    '    sum ← sum + i',
    '    // 缺少 i ← i + 1',
    '输出 sum',
    'total ← 0',
    'for k ← 1 to n-1',
    '    total ← total + k',
    '输出 total'
  ],
  languages: {
    c: [
      'int n = 3;',
      'int i = 1;',
      'int sum = 0;',
      'while (i <= n) {',
      '    sum = sum + i;',
      '    // 缺少 i++;',
      '}',
      'printf("%d", sum);',
      'int total = 0;',
      'for (int k = 1; k < n; k++) {',
      '    total = total + k;',
      '}',
      'printf("%d", total);'
    ],
    python: [
      'n = 3',
      'i = 1',
      'sum = 0',
      'while i <= n:',
      '    sum = sum + i',
      '    # 缺少 i += 1',
      'print(sum)',
      'total = 0',
      'for k in range(1, n):',
      '    total = total + k',
      'print(total)'
    ]
  },
  lineMap: {
    pseudo: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    c: [0, 1, 2, 3, 4, 5, 7, 8, 9, 10, 12],
    python: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  },
  steps: [
    step(null, { n: 3, i: 1, sum: 0 }, {
      narration: '错误一：循环变量 i 在循环体内从不更新，条件 i ≤ n 永远成立。这里只演示前几步，真实运行会无限循环。',
      log: '准备演示死循环'
    }),
    step(3, { n: 3, i: 1, sum: 0 }, {
      i: 1, sum: 0, danger: true,
      warning: '危险：i 没有更新，条件永远为真',
      narration: '第 1 次判断：i = 1 ≤ 3 成立，进入循环体。',
      log: '1 ≤ 3 → 真'
    }),
    step(4, { n: 3, i: 1, sum: 1 }, {
      i: 1, sum: 1, danger: true,
      warning: '循环体里缺少 i ← i + 1',
      rows: [{ i: 1, before: 0, after: 1 }],
      narration: 'sum ← 0 + 1 = 1。注意循环体里没有更新 i 的语句。',
      log: 'sum ← 0 + 1 = 1'
    }),
    step(3, { n: 3, i: 1, sum: 1 }, {
      i: 1, sum: 1, danger: true,
      warning: '第 2 次判断：i 仍然是 1，条件依然成立',
      rows: [{ i: 1, before: 0, after: 1 }],
      narration: '第 2 次判断：i 还是 1，条件仍然成立——这就是死循环。',
      log: '1 ≤ 3 → 真（再次进入）'
    }),
    step(4, { n: 3, i: 1, sum: 2 }, {
      i: 1, sum: 2, danger: true,
      warning: 'sum 无限增长，程序永远不会结束',
      rows: [{ i: 1, before: 0, after: 1 }, { i: 1, before: 1, after: 2 }],
      narration: 'sum 不断累加同一个 i = 1，永远达不到退出条件。实际运行时必须人工中止。',
      log: 'sum ← 1 + 1 = 2'
    }),
    step(6, { n: 3, i: 1, sum: 2 }, {
      i: 1, sum: 2, danger: true,
      warning: '这行输出在死循环中永远不会执行',
      rows: [{ i: 1, before: 0, after: 1 }, { i: 1, before: 1, after: 2 }],
      narration: '死循环后面的输出语句永远执行不到。循环必须保证条件最终会变成假。',
      log: '（无法到达）'
    }),
    step(7, { n: 3, total: 0 }, {
      n: 3, warning: '', danger: false, rows: [],
      narration: '错误二：想求 1 + 2 + 3 = 6，但循环上界写成了 n-1。',
      log: 'total ← 0'
    }),
    step(8, { n: 3, total: 0, k: 1 }, {
      i: 1, sum: 0, rows: [],
      narration: 'for k ← 1 to n-1：k 只取 1 和 2，恰好少算了最后一项 3。',
      log: 'k 的取值范围是 1、2'
    }),
    step(9, { n: 3, total: 1, k: 1 }, {
      i: 1, sum: 1, rows: [{ i: 1, before: 0, after: 1 }],
      narration: 'total ← 0 + 1 = 1。',
      log: 'total ← 0 + 1 = 1'
    }),
    step(9, { n: 3, total: 3, k: 2 }, {
      i: 2, sum: 3, rows: [{ i: 1, before: 0, after: 1 }, { i: 2, before: 1, after: 3 }],
      narration: 'total ← 1 + 2 = 3。循环结束，3 没有被加进去。',
      log: 'total ← 1 + 2 = 3'
    }),
    step(10, { n: 3, total: 3, k: 3 }, {
      i: 3, sum: 3, warning: '输出 3，但正确答案是 6',
      rows: [{ i: 1, before: 0, after: 1 }, { i: 2, before: 1, after: 3 }],
      narration: '输出 total = 3，正确答案是 6。这就是典型的"差一错误"（off-by-one）。',
      log: '输出: 3（应为 6）'
    }),
    step(null, { n: 3, total: 3, k: 3 }, {
      i: 3, sum: 3, warning: '',
      rows: [{ i: 1, before: 0, after: 1 }, { i: 2, before: 1, after: 3 }],
      narration: '小结：循环必须有更新，且条件最终为假；上界写 n 还是 n-1，取决于下标从 0 还是 1 开始。',
      log: '结束'
    })
  ]
}
