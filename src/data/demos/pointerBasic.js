// 演示：指针基础 —— 地址、取地址 &、解引用 *，以及通过指针间接修改变量
function viz(aValue, pointerValue, highlight, status, changedA) {
  return {
    type: 'pointer',
    title: '指针基础：地址与解引用',
    cells: [
      { address: '0x1000', name: 'a', value: String(aValue), changed: !!changedA },
      {
        address: '0x2000',
        name: 'p',
        value: pointerValue,
        pointer: pointerValue !== '—'
      }
    ],
    targetAddress: pointerValue === '—' ? null : '0x1000',
    highlight,
    status
  }
}

export default {
  id: 'pointerBasic',
  chapter: '指针',
  title: '指针基础：地址与解引用',
  concepts: ['地址', '& 取地址', '* 解引用'],
  noPython: true, // Python 没有指针概念，代码面板只显示伪代码 / C
  pseudocode: [
    'a ← 10',
    'p ← &a',
    '输出 p',
    '输出 *p',
    '*p ← 20',
    '输出 a'
  ],
  languages: {
    c: [
      'int a = 10;',
      'int *p = &a;',
      'printf("%p", (void*)p);',
      'printf("%d", *p);',
      '*p = 20;',
      'printf("%d", a);'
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
      line: null,
      vars: { a: 10, p: '—' },
      viz: viz(10, '—', null, '内存会给每个变量分配一个地址：a 住在 0x1000，p 住在 0x2000。'),
      narration: '指针是"保存地址的变量"。普通变量 a 保存数值 10，指针变量 p 将用来保存某个变量的地址。',
      log: '准备演示指针'
    },
    {
      line: 0,
      vars: { a: 10, p: '—' },
      viz: viz(10, '—', 'a', '把整数 10 存入变量 a，它的内存地址是 0x1000。'),
      narration: '执行 a ← 10：变量 a 占据地址 0x1000 的存储空间，里面放着 10。',
      log: 'a ← 10'
    },
    {
      line: 1,
      vars: { a: 10, p: '0x1000' },
      viz: viz(10, '0x1000', 'p', '&a 得到 a 的地址 0x1000；p 里保存的是地址，不是 10。'),
      narration: '执行 p ← &a：& 是取地址运算符。指针 p 现在"指向"变量 a。注意 p 自己也有地址 0x2000。',
      log: 'p ← &a = 0x1000'
    },
    {
      line: 2,
      vars: { a: 10, p: '0x1000' },
      viz: viz(10, '0x1000', 'p', '输出 p：得到地址 0x1000。'),
      narration: '输出 p 会打印地址 0x1000，而不是 10。这就是"指针的值是一个地址"。',
      log: '输出: 0x1000'
    },
    {
      line: 3,
      vars: { a: 10, p: '0x1000' },
      viz: viz(10, '0x1000', 'a', '*p 表示取 p 所指地址里的值，也就是 a 的值 10。'),
      narration: '* 是解引用运算符：*p 沿着地址 0x1000 找到 a，读出它的值 10。',
      log: '输出: 10'
    },
    {
      line: 4,
      vars: { a: 20, p: '0x1000' },
      viz: viz(20, '0x1000', 'a', '*p ← 20：通过地址找到 a 并写入 20，a 从 10 变成 20。', true),
      narration: '执行 *p ← 20：这是通过指针间接修改变量。改的是地址 0x1000 处的 a，而不是 p 本身。',
      log: '*p ← 20 → a 变为 20'
    },
    {
      line: 5,
      vars: { a: 20, p: '0x1000' },
      viz: viz(20, '0x1000', 'a', '输出 a = 20：指针的间接修改生效了。'),
      narration: '输出 a 得到 20。可见通过指针可以绕过变量名，直接操作它指向的那块内存。',
      log: '输出: 20'
    },
    {
      line: null,
      vars: { a: 20, p: '0x1000' },
      viz: viz(20, '0x1000', null, '小结：& 取地址，* 取地址上的值；指针让你间接访问变量。'),
      narration: '小结：p 保存地址，*p 代表 p 指向的变量。& 与 * 是一对互逆的操作。',
      log: '结束'
    }
  ]
}
