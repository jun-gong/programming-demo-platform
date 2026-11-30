// 演示 5：函数调用与调用栈 —— 形参是实参的拷贝，栈帧后进先出
export default {
  id: 'func',
  chapter: '函数与递归',
  title: '函数调用：调用栈与参数传递',
  concepts: ['函数', '调用栈', '形参实参'],
  pseudocode: [
    '主程序: x ← 2',
    'y ← 求和(x, 3)',
    '输出 y',
    '函数 求和(a, b)',
    '    结果 ← a + b',
    '    返回 结果'
  ],
  languages: {
    c: [
      'int x = 2;',
      'int y = add(x, 3);',
      'printf("%d", y);',
      'int add(int a, int b) {',
      '    int result = a + b;',
      '    return result;',
      '}'
    ],
    python: [
      'x = 2',
      'y = add(x, 3)',
      'print(y)',
      'def add(a, b):',
      '    result = a + b',
      '    return result'
    ]
  },
  lineMap: {
    pseudo: [0, 1, 2, 3, 4, 5],
    c: [0, 1, 2, 3, 4, 5],
    python: [0, 1, 2, 3, 4, 5]
  },
  steps: [
    {
      line: null,
      vars: { x: 2 },
      viz: { type: 'callstack', frames: [{ name: '主程序', vars: { x: 2 } }], returnValue: null },
      narration: '主程序开始执行，先把实参 x = 2 准备好，准备调用求和函数。',
      log: '准备调用 求和(2, 3)'
    },
    {
      line: 1,
      vars: { x: 2 },
      viz: { type: 'callstack', frames: [{ name: '主程序', vars: { x: 2 } }], returnValue: null },
      narration: '执行 y ← 求和(x, 3)：主程序在这里暂停，把参数 2 和 3 传给被调用函数。',
      log: '调用 求和(2, 3)'
    },
    {
      line: 3,
      vars: { x: 2, a: 2, b: 3 },
      viz: {
        type: 'callstack',
        frames: [
          { name: '主程序', vars: { x: 2 } },
          { name: '求和(a, b)', vars: { a: 2, b: 3 } }
        ],
        returnValue: null
      },
      narration: '新栈帧入栈：形参 a、b 分别得到实参的拷贝 2 和 3。每个函数有自己的局部变量空间。',
      log: '栈帧 求和(a=2, b=3) 入栈'
    },
    {
      line: 4,
      vars: { x: 2, a: 2, b: 3, 结果: 5 },
      viz: {
        type: 'callstack',
        frames: [
          { name: '主程序', vars: { x: 2 } },
          { name: '求和(a, b)', vars: { a: 2, b: 3, 结果: 5 } }
        ],
        returnValue: null
      },
      narration: '在被调用函数内部计算 a + b = 5，结果存在自己的栈帧里，主程序看不到。',
      log: '结果 ← 2 + 3 = 5'
    },
    {
      line: 5,
      vars: { x: 2, y: 5 },
      viz: {
        type: 'callstack',
        frames: [{ name: '主程序', vars: { x: 2, y: 5 } }],
        returnValue: 5
      },
      narration: 'return 5：求和栈帧弹出，返回值交回主程序并赋给 y。栈帧遵循后进先出。',
      log: '返回 5 → y = 5'
    },
    {
      line: 2,
      vars: { x: 2, y: 5 },
      viz: { type: 'callstack', frames: [{ name: '主程序', vars: { x: 2, y: 5 } }], returnValue: null },
      narration: '主程序恢复执行，输出 y = 5。调用结束后控制权回到调用点之后。',
      log: '输出: 5'
    },
    {
      line: null,
      vars: { x: 2, y: 5 },
      viz: { type: 'callstack', frames: [{ name: '主程序', vars: { x: 2, y: 5 } }], returnValue: null },
      narration: '小结：调用时入栈、返回时出栈；形参是实参的拷贝，函数不能直接修改主程序中的变量。',
      log: '结束'
    }
  ]
}
