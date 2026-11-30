// 演示 1：变量与赋值 —— 赋值是"值的拷贝"，不是别名
export default {
  id: 'variables',
  chapter: '变量与数据类型',
  title: '变量与赋值：值是拷贝，不是别名',
  concepts: ['变量', '赋值', '值拷贝'],
  pseudocode: ['a ← 3', 'b ← a', 'a ← 5', '输出 a, b'],
  languages: {
    c: ['int a = 3;', 'int b = a;', 'a = 5;', 'printf("%d %d", a, b);'],
    python: ['a = 3', 'b = a', 'a = 5', 'print(a, b)']
  },
  // 伪代码行号 -> 对应语言行号（索引从 0 开始）
  lineMap: {
    pseudo: [0, 1, 2, 3],
    c: [0, 1, 2, 3],
    python: [0, 1, 2, 3]
  },
  steps: [
    {
      line: null,
      vars: {},
      viz: { type: 'varbox', boxes: [] },
      narration: '程序刚开始，内存中还没有变量。接下来把整数 3 存入名为 a 的变量。',
      log: '准备执行第 1 行'
    },
    {
      line: 0,
      vars: { a: 3 },
      viz: { type: 'varbox', boxes: [{ name: 'a', value: 3, changed: true }] },
      narration: '执行 a ← 3：创建变量盒 a，把值 3 放进去。变量是"装值的盒子"。',
      log: 'a ← 3'
    },
    {
      line: 1,
      vars: { a: 3, b: 3 },
      viz: {
        type: 'varbox',
        boxes: [
          { name: 'a', value: 3 },
          { name: 'b', value: 3, changed: true, from: 'a' }
        ]
      },
      narration: '执行 b ← a：读取 a 的值 3，复制一份放进新盒子 b。b 得到的是值的副本。',
      log: 'b ← a = 3'
    },
    {
      line: 2,
      vars: { a: 5, b: 3 },
      viz: {
        type: 'varbox',
        boxes: [
          { name: 'a', value: 5, changed: true },
          { name: 'b', value: 3 }
        ]
      },
      narration: '执行 a ← 5：只修改盒子 a 里的内容。b 是另一个独立的盒子，完全不受影响。',
      log: 'a ← 5（b 仍为 3）'
    },
    {
      line: 3,
      vars: { a: 5, b: 3 },
      viz: {
        type: 'varbox',
        boxes: [{ name: 'a', value: 5 }, { name: 'b', value: 3 }]
      },
      narration: '输出 a=5、b=3。如果 b 是 a 的别名，这里就会一起变成 5——但赋值是拷贝，所以不会。',
      log: '输出: a=5, b=3'
    }
  ]
}
