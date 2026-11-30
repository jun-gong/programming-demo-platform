// 演示 4：数组求最大值 —— 下标访问与"擂台法"一趟扫描
export default {
  id: 'array',
  chapter: '数组与字符串',
  title: '数组求最大值：下标与擂台法',
  concepts: ['数组', '下标', '遍历'],
  pseudocode: [
    'a ← [3, 7, 2, 9, 5]',
    'max ← a[0]',
    'for i ← 1 to 4',
    '    若 a[i] > max 则',
    '        max ← a[i]',
    '输出 max'
  ],
  languages: {
    c: [
      'int a[5] = {3, 7, 2, 9, 5};',
      'int max = a[0];',
      'for (int i = 1; i < 5; i++) {',
      '    if (a[i] > max) {',
      '        max = a[i];',
      '    }',
      '}',
      'printf("%d", max);'
    ],
    python: [
      'a = [3, 7, 2, 9, 5]',
      'max = a[0]',
      'for i in range(1, len(a)):',
      '    if a[i] > max:',
      '        max = a[i]',
      'print(max)'
    ]
  },
  lineMap: {
    pseudo: [0, 1, 2, 3, 4, 5],
    c: [0, 1, 2, 3, 4, 7], // C 的 if 与 for 各多出一行收尾大括号
    python: [0, 1, 2, 3, 4, 5]
  },
  steps: [
    {
      line: null,
      vars: { a: '[3, 7, 2, 9, 5]' },
      viz: { type: 'array', values: [3, 7, 2, 9, 5], currentIndex: null, maxIndex: null, maxValue: null },
      narration: '数组 a 存放 5 个元素，下标从 0 到 4，在内存中连续排列。每个元素占一格。',
      log: '准备查找最大值'
    },
    {
      line: 1,
      vars: { a: '[3, 7, 2, 9, 5]', max: 3 },
      viz: { type: 'array', values: [3, 7, 2, 9, 5], currentIndex: null, maxIndex: 0, maxValue: 3 },
      narration: '先假设 a[0] = 3 是当前最大值——它就是初始"擂主"。',
      log: 'max ← a[0] = 3'
    },
    {
      line: 2,
      vars: { a: '[3, 7, 2, 9, 5]', max: 3, i: 1 },
      viz: { type: 'array', values: [3, 7, 2, 9, 5], currentIndex: 1, maxIndex: 0, maxValue: 3 },
      narration: 'i ← 1：让 a[1] 作为第一个挑战者上场，与擂主比较。',
      log: 'i ← 1'
    },
    {
      line: 3,
      vars: { a: '[3, 7, 2, 9, 5]', max: 3, i: 1 },
      viz: { type: 'array', values: [3, 7, 2, 9, 5], currentIndex: 1, maxIndex: 0, maxValue: 3 },
      narration: '比较 a[1] = 7 与 max = 3：7 > 3 成立，挑战成功！',
      log: '7 > 3 → 真'
    },
    {
      line: 4,
      vars: { a: '[3, 7, 2, 9, 5]', max: 7, i: 1 },
      viz: { type: 'array', values: [3, 7, 2, 9, 5], currentIndex: 1, maxIndex: 1, maxValue: 7 },
      narration: '更新擂主：max ← a[1] = 7。新的擂主是下标 1 的元素。',
      log: 'max ← a[1] = 7'
    },
    {
      line: 2,
      vars: { a: '[3, 7, 2, 9, 5]', max: 7, i: 2 },
      viz: { type: 'array', values: [3, 7, 2, 9, 5], currentIndex: 2, maxIndex: 1, maxValue: 7 },
      narration: 'i ← 2：挑战者 a[2] = 2 上场。',
      log: 'i ← 2'
    },
    {
      line: 3,
      vars: { a: '[3, 7, 2, 9, 5]', max: 7, i: 2 },
      viz: { type: 'array', values: [3, 7, 2, 9, 5], currentIndex: 2, maxIndex: 1, maxValue: 7 },
      narration: '2 > 7 不成立，擂主不变，什么也不做。',
      log: '2 > 7 → 假'
    },
    {
      line: 2,
      vars: { a: '[3, 7, 2, 9, 5]', max: 7, i: 3 },
      viz: { type: 'array', values: [3, 7, 2, 9, 5], currentIndex: 3, maxIndex: 1, maxValue: 7 },
      narration: 'i ← 3：挑战者 a[3] = 9 上场。',
      log: 'i ← 3'
    },
    {
      line: 3,
      vars: { a: '[3, 7, 2, 9, 5]', max: 7, i: 3 },
      viz: { type: 'array', values: [3, 7, 2, 9, 5], currentIndex: 3, maxIndex: 1, maxValue: 7 },
      narration: '9 > 7 成立，挑战成功！',
      log: '9 > 7 → 真'
    },
    {
      line: 4,
      vars: { a: '[3, 7, 2, 9, 5]', max: 9, i: 3 },
      viz: { type: 'array', values: [3, 7, 2, 9, 5], currentIndex: 3, maxIndex: 3, maxValue: 9 },
      narration: '更新擂主：max ← a[3] = 9。',
      log: 'max ← a[3] = 9'
    },
    {
      line: 2,
      vars: { a: '[3, 7, 2, 9, 5]', max: 9, i: 4 },
      viz: { type: 'array', values: [3, 7, 2, 9, 5], currentIndex: 4, maxIndex: 3, maxValue: 9 },
      narration: 'i ← 4：最后一位挑战者 a[4] = 5 上场。',
      log: 'i ← 4'
    },
    {
      line: 3,
      vars: { a: '[3, 7, 2, 9, 5]', max: 9, i: 4 },
      viz: { type: 'array', values: [3, 7, 2, 9, 5], currentIndex: 4, maxIndex: 3, maxValue: 9 },
      narration: '5 > 9 不成立，擂主仍然是 9。',
      log: '5 > 9 → 假'
    },
    {
      line: 5,
      vars: { a: '[3, 7, 2, 9, 5]', max: 9, i: 4 },
      viz: { type: 'array', values: [3, 7, 2, 9, 5], currentIndex: null, maxIndex: 3, maxValue: 9 },
      narration: '所有元素都比较完毕：最大值是 a[3] = 9。',
      log: '输出: 9'
    },
    {
      line: null,
      vars: { a: '[3, 7, 2, 9, 5]', max: 9, i: 4 },
      viz: { type: 'array', values: [3, 7, 2, 9, 5], currentIndex: null, maxIndex: 3, maxValue: 9 },
      narration: '数组下标从 0 开始；用擂台法只需从头到尾扫描一趟，就能找出最大值。',
      log: '结束'
    }
  ]
}
