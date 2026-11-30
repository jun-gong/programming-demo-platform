// 演示 7：冒泡排序 —— 相邻比较交换，每趟把未排序区的最大值送到右端
function step(line, values, opts) {
  return {
    line,
    vars: { a: '[' + values.join(', ') + ']', j: opts.pass ?? null, i: opts.i ?? null },
    viz: {
      type: 'sort',
      values: [...values],
      comparing: opts.comparing || [],
      swapped: opts.swapped || [],
      sortedFrom: opts.sortedFrom ?? -1,
      pass: opts.pass ?? 0,
      i: opts.i ?? null
    },
    narration: opts.narration,
    log: opts.log
  }
}

export default {
  id: 'bubble',
  chapter: '基础算法',
  title: '冒泡排序：相邻比较与交换',
  concepts: ['排序', '相邻交换', '双层循环'],
  pseudocode: [
    'a ← [5, 3, 8, 4, 2]',
    'for j ← 0 to 3',
    '    for i ← 0 to 3-j',
    '        若 a[i] > a[i+1] 则',
    '            交换 a[i] 和 a[i+1]',
    '输出 a'
  ],
  languages: {
    c: [
      'int a[5] = {5, 3, 8, 4, 2};',
      'for (int j = 0; j < 4; j++) {',
      '    for (int i = 0; i < 4 - j; i++) {',
      '        if (a[i] > a[i + 1]) {',
      '            swap(a[i], a[i + 1]);',
      '        }',
      '    }',
      '}',
      'printf_array(a);'
    ],
    python: [
      'a = [5, 3, 8, 4, 2]',
      'for j in range(4):',
      '    for i in range(4 - j):',
      '        if a[i] > a[i + 1]:',
      '            a[i], a[i + 1] = a[i + 1], a[i]',
      'print(a)'
    ]
  },
  lineMap: {
    pseudo: [0, 1, 2, 3, 4, 5],
    c: [0, 1, 2, 3, 4, 9],
    python: [0, 1, 2, 3, 4, 5]
  },
  steps: [
    step(null, [5, 3, 8, 4, 2], { narration: '初始数组 [5, 3, 8, 4, 2]。冒泡排序用相邻比较交换，把大元素逐步"浮"到右端。', log: '准备排序' }),
    step(1, [5, 3, 8, 4, 2], { pass: 0, narration: '第 1 趟（j=0）：扫描下标 0~3，共 4 次相邻比较。', log: 'j ← 0' }),
    step(4, [3, 5, 8, 4, 2], { comparing: [0, 1], swapped: [0, 1], pass: 0, i: 0, narration: '比较 a[0]=5 与 a[1]=3：5 > 3，交换。', log: '5 > 3 → 交换 a[0]、a[1]' }),
    step(2, [3, 5, 8, 4, 2], { comparing: [1, 2], pass: 0, i: 1, narration: '比较 a[1]=5 与 a[2]=8：5 > 8 为假，不交换。', log: '5 > 8 → 假' }),
    step(4, [3, 5, 4, 8, 2], { comparing: [2, 3], swapped: [2, 3], pass: 0, i: 2, narration: '比较 a[2]=8 与 a[3]=4：8 > 4，交换。', log: '8 > 4 → 交换 a[2]、a[3]' }),
    step(4, [3, 5, 4, 2, 8], { comparing: [3, 4], swapped: [3, 4], sortedFrom: 4, pass: 0, i: 3, narration: '比较 a[3]=8 与 a[4]=2：交换。第 1 趟结束，最大值 8 已到达右端并固定。', log: '8 > 2 → 交换；8 就位' }),
    step(1, [3, 5, 4, 2, 8], { sortedFrom: 4, pass: 1, narration: '第 2 趟（j=1）：末尾的 8 已排好，只需扫描下标 0~2。', log: 'j ← 1' }),
    step(2, [3, 5, 4, 2, 8], { comparing: [0, 1], sortedFrom: 4, pass: 1, i: 0, narration: '比较 3 与 5：3 > 5 为假，不交换。', log: '3 > 5 → 假' }),
    step(4, [3, 4, 5, 2, 8], { comparing: [1, 2], swapped: [1, 2], sortedFrom: 4, pass: 1, i: 1, narration: '比较 5 与 4：5 > 4，交换。', log: '5 > 4 → 交换 a[1]、a[2]' }),
    step(4, [3, 4, 2, 5, 8], { comparing: [2, 3], swapped: [2, 3], sortedFrom: 3, pass: 1, i: 2, narration: '比较 5 与 2：交换。第 2 趟结束，次大值 5 就位。', log: '5 > 2 → 交换；5 就位' }),
    step(1, [3, 4, 2, 5, 8], { sortedFrom: 3, pass: 2, narration: '第 3 趟（j=2）：只需扫描下标 0~1。', log: 'j ← 2' }),
    step(2, [3, 4, 2, 5, 8], { comparing: [0, 1], sortedFrom: 3, pass: 2, i: 0, narration: '比较 3 与 4：3 > 4 为假，不交换。', log: '3 > 4 → 假' }),
    step(4, [3, 2, 4, 5, 8], { comparing: [1, 2], swapped: [1, 2], sortedFrom: 2, pass: 2, i: 1, narration: '比较 4 与 2：交换。第 3 趟结束，4 就位。', log: '4 > 2 → 交换；4 就位' }),
    step(1, [3, 2, 4, 5, 8], { sortedFrom: 2, pass: 3, narration: '第 4 趟（j=3）：只剩下标 0 与 1 需要比较。', log: 'j ← 3' }),
    step(4, [2, 3, 4, 5, 8], { comparing: [0, 1], swapped: [0, 1], sortedFrom: 1, pass: 3, i: 0, narration: '比较 3 与 2：交换。此时整个数组已经有序。', log: '3 > 2 → 交换；全部有序' }),
    step(5, [2, 3, 4, 5, 8], { sortedFrom: 0, narration: '输出排序结果：[2, 3, 4, 5, 8]。', log: '输出: [2, 3, 4, 5, 8]' }),
    step(null, [2, 3, 4, 5, 8], { sortedFrom: 0, narration: '小结：n 个元素需要 n-1 趟；每趟把未排序区间的最大值送到右端。', log: '结束' })
  ]
}
