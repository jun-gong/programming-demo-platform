// 演示 8：二分查找 —— 前提有序，每次排除一半区间
function step(line, opts) {
  return {
    line,
    vars: {
      a: '[2, 5, 8, 12, 16, 23, 31]',
      target: 23,
      low: opts.low,
      high: opts.high,
      mid: opts.mid ?? null
    },
    viz: {
      type: 'search',
      values: [2, 5, 8, 12, 16, 23, 31],
      low: opts.low,
      high: opts.high,
      mid: opts.mid ?? null,
      target: 23,
      found: opts.found ?? null,
      eliminated: opts.eliminated || [],
      status: opts.status
    },
    narration: opts.narration,
    log: opts.log
  }
}
const eliminated = n => Array.from({ length: n }, (_, i) => i)

export default {
  id: 'binarySearch',
  chapter: '基础算法',
  title: '二分查找：每次排除一半',
  concepts: ['查找', '有序前提', '折半'],
  pseudocode: [
    'a ← [2, 5, 8, 12, 16, 23, 31]',
    'target ← 23',
    'low ← 0',
    'high ← 6',
    '当 low ≤ high 时',
    '    mid ← floor((low + high) / 2)',
    '    若 a[mid] = target 则 返回 mid',
    '    若 a[mid] < target 则',
    '        low ← mid + 1',
    '    否则',
    '        high ← mid - 1',
    '返回 -1'
  ],
  languages: {
    c: [
      'int a[7] = {2, 5, 8, 12, 16, 23, 31};',
      'int target = 23;',
      'int low = 0;',
      'int high = 6;',
      'while (low <= high) {',
      '    int mid = (low + high) / 2;',
      '    if (a[mid] == target) return mid;',
      '    if (a[mid] < target) {',
      '        low = mid + 1;',
      '    } else {',
      '        high = mid - 1;',
      '    }',
      '}',
      'return -1;'
    ],
    python: [
      'a = [2, 5, 8, 12, 16, 23, 31]',
      'target = 23',
      'low = 0',
      'high = 6',
      'while low <= high:',
      '    mid = (low + high) // 2',
      '    if a[mid] == target: return mid',
      '    elif a[mid] < target:',
      '        low = mid + 1',
      '    else:',
      '        high = mid - 1',
      'return -1'
    ]
  },
  lineMap: {
    pseudo: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    c: [0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 13],
    python: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12]
  },
  steps: [
    step(null, { low: 0, high: 6, status: '初始化', narration: '有序数组长度为 7，目标 target = 23。初始查找区间是 [0, 6]，二分查找的前提是数组必须有序。', log: '准备查找 23' }),
    step(5, { low: 0, high: 6, mid: 3, status: '计算中点', narration: 'mid ← floor((0 + 6) / 2) = 3，a[3] = 12。', log: 'mid ← 3' }),
    step(8, { low: 4, high: 6, mid: 3, eliminated: eliminated(4), status: '目标在右半侧', narration: 'a[3] = 12 < 23，目标只可能在右半侧，low ← mid + 1 = 4。左边 4 个元素被排除。', log: '12 < 23 → low ← 4' }),
    step(5, { low: 4, high: 6, mid: 5, eliminated: eliminated(4), status: '计算中点', narration: '新区间 [4, 6]，mid ← floor((4 + 6) / 2) = 5，a[5] = 23。', log: 'mid ← 5' }),
    step(6, { low: 4, high: 6, mid: 5, eliminated: eliminated(4), found: 5, status: '命中目标', narration: 'a[5] = 23 正好等于 target，返回下标 5。', log: 'a[5] = 23 → 返回 5' }),
    step(null, { low: 4, high: 6, mid: 5, eliminated: eliminated(4), found: 5, status: '查找结束', narration: '查找结束：比较 2 次就找到目标，返回下标 5。若区间缩到空仍未命中，则返回 -1。', log: '结束' })
  ]
}
