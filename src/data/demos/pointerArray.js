// 演示：指针与数组 —— 数组名是首地址，p+i 与 *(p+i) 的等价关系
function viz(index, targetIndex, status) {
  return {
    type: 'pointerarray',
    title: '指针与数组',
    values: [3, 7, 2, 9],
    baseAddress: '0x1000',
    index,
    targetIndex,
    status
  }
}

export default {
  id: 'pointerArray',
  chapter: '指针',
  title: '指针与数组：地址与偏移',
  concepts: ['数组首地址', '指针移动', '等价访问'],
  noPython: true,
  pseudocode: [
    'a ← [3, 7, 2, 9]',
    'p ← a',
    '输出 *p',
    'p ← p + 1',
    '输出 *p',
    '输出 *(p + 2)'
  ],
  languages: {
    c: [
      'int a[4] = {3, 7, 2, 9};',
      'int *p = a;',
      'printf("%d", *p);',
      'p++;',
      'printf("%d", *p);',
      'printf("%d", *(p + 2));'
    ],
    python: ['# Python 没有指针概念，本演示仅提供伪代码 / C 对照']
  },
  lineMap: {
    pseudo: [0, 1, 2, 3, 4, 5],
    c: [0, 1, 2, 3, 4, 5],
    python: [0, 0, 0, 0, 0, 0]
  },
  steps: [
    {
      line: 0,
      vars: { a: '[3, 7, 2, 9]' },
      viz: viz(null, null, '数组在内存中连续存放：首地址 0x1000，每个 int 占 4 字节。'),
      narration: '数组 a 的 4 个元素连续存放，地址依次是 0x1000、0x1004、0x1008、0x100C。',
      log: '创建数组 a'
    },
    {
      line: 1,
      vars: { a: '[3, 7, 2, 9]', p: '0x1000' },
      viz: viz(0, 0, '数组名 a 就是首地址；p ← a 让 p 指向 a[0]。'),
      narration: '执行 p ← a：数组名代表数组首元素的地址，所以 p 指向 a[0]（地址 0x1000）。',
      log: 'p ← a = 0x1000'
    },
    {
      line: 2,
      vars: { a: '[3, 7, 2, 9]', p: '0x1000' },
      viz: viz(0, 0, '*p 取 p 当前指向的元素 a[0] = 3。'),
      narration: '输出 *p = 3。此时 p 指向下标 0，*p 等价于 a[0]。',
      log: '输出: 3'
    },
    {
      line: 3,
      vars: { a: '[3, 7, 2, 9]', p: '0x1004' },
      viz: viz(1, 1, 'p ← p + 1：地址增加 4 字节，p 指向 a[1]（0x1004）。'),
      narration: '指针加 1 不是地址加 1 字节，而是移动到下一个元素：地址从 0x1000 变成 0x1004。',
      log: 'p ← p + 1 → 0x1004'
    },
    {
      line: 4,
      vars: { a: '[3, 7, 2, 9]', p: '0x1004' },
      viz: viz(1, 1, '此时 *p 取 a[1] = 7。'),
      narration: '输出 *p = 7。p 移动后，同一个表达式 *p 取到的元素变了。',
      log: '输出: 7'
    },
    {
      line: 5,
      vars: { a: '[3, 7, 2, 9]', p: '0x1004' },
      viz: viz(1, 3, '*(p + 2)：从当前位置再向后 2 个元素，指向 a[3] = 9。'),
      narration: 'p 指向 a[1]，p + 2 指向 a[3]，所以 *(p + 2) = 9。',
      log: '输出: 9'
    },
    {
      line: null,
      vars: { a: '[3, 7, 2, 9]', p: '0x1004' },
      viz: viz(1, 3, '等价关系：p + i ↔ &a[i]，*(p + i) ↔ a[i]。'),
      narration: '小结：p + i 等价于 &a[i]，*(p + i) 等价于 a[i]。指针和数组在访问方式上是统一的。',
      log: '结束'
    }
  ]
}
