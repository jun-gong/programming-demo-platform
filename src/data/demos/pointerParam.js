// 演示：指针作函数参数 —— 传值交换失败、传址交换成功
function viz(x, y, mode, local, pointers, status) {
  return {
    type: 'pointerparam',
    title: '指针作函数参数',
    x,
    y,
    mode,
    local,
    pointers,
    status
  }
}

export default {
  id: 'pointerParam',
  chapter: '指针',
  title: '指针作参数：传值与传址',
  concepts: ['值传递', '地址传递', '间接修改'],
  noPython: true,
  pseudocode: [
    'x ← 3',
    'y ← 7',
    '交换值(x, y)',
    '输出 x, y',
    '交换地址(&x, &y)',
    '输出 x, y'
  ],
  languages: {
    c: [
      'int x = 3;',
      'int y = 7;',
      'swapValue(x, y);   // 形参是副本',
      'printf("%d %d", x, y);',
      'swapAddr(&x, &y);  // 形参是指针',
      'printf("%d %d", x, y);'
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
      vars: { x: 3, y: 7 },
      viz: viz(3, 7, 'none', null, null, '目标：交换 x 和 y。先比较传值和传址两种参数传递方式。'),
      narration: '主程序中有两个变量 x = 3、y = 7。下面分别用传值和传址调用交换函数。',
      log: 'x ← 3，y ← 7'
    },
    {
      line: 2,
      vars: { x: 3, y: 7 },
      viz: viz(3, 7, 'value', { a: 3, b: 7 }, null, '传值：x、y 的值被拷贝给形参 a、b，函数操作的是副本。'),
      narration: '调用 交换值(x, y)：形参 a、b 得到的是 x、y 的值拷贝，与主程序中的变量不是同一块内存。',
      log: '调用 交换值(3, 7)'
    },
    {
      line: 2,
      vars: { x: 3, y: 7 },
      viz: viz(3, 7, 'value', { a: 7, b: 3 }, null, '函数内部交换 a、b：a=7，b=3。但 x、y 没有变化。'),
      narration: '在函数内部交换 a 和 b，只是把两个副本交换了，主程序的 x、y 完全不受影响。',
      log: 'a ↔ b（副本交换）'
    },
    {
      line: 3,
      vars: { x: 3, y: 7 },
      viz: viz(3, 7, 'value', { a: 7, b: 3 }, null, '输出 x=3, y=7 —— 传值方式交换失败。'),
      narration: '输出 x = 3、y = 7，交换没有生效。这是传值调用的特点：函数不能修改实参。',
      log: '输出: 3 7'
    },
    {
      line: 4,
      vars: { x: 3, y: 7 },
      viz: viz(3, 7, 'address', null, [{ name: 'pa', target: 'x' }, { name: 'pb', target: 'y' }], '传址：pa ← &x，pb ← &y，指针保存 x、y 的地址。'),
      narration: '调用 交换地址(&x, &y)：pa 保存 x 的地址，pb 保存 y 的地址，函数可以通过地址找到原变量。',
      log: '调用 交换地址(&x, &y)'
    },
    {
      line: 4,
      vars: { x: 7, y: 3 },
      viz: viz(7, 3, 'address', null, [{ name: 'pa', target: 'x' }, { name: 'pb', target: 'y' }], '通过 *pa、*pb 交换：x=7，y=3，主程序变量被真正修改。'),
      narration: '执行 *pa ↔ *pb：沿着地址找到 x 和 y 并交换它们的值，这次改的是主程序中的变量。',
      log: '*pa ↔ *pb → x=7, y=3'
    },
    {
      line: 5,
      vars: { x: 7, y: 3 },
      viz: viz(7, 3, 'address', null, [{ name: 'pa', target: 'x' }, { name: 'pb', target: 'y' }], '输出 x=7, y=3 —— 传址方式交换成功。'),
      narration: '输出 x = 7、y = 3，交换成功。想让函数修改调用者的数据，就需要传递地址。',
      log: '输出: 7 3'
    },
    {
      line: null,
      vars: { x: 7, y: 3 },
      viz: viz(7, 3, 'address', null, [{ name: 'pa', target: 'x' }, { name: 'pb', target: 'y' }], '小结：传值传的是副本；传址传的是地址，可以间接修改原变量。'),
      narration: '小结：传值调用保护了实参；传址调用让函数能修改调用者的数据，代价是需要理解地址和解引用。',
      log: '结束'
    }
  ]
}
