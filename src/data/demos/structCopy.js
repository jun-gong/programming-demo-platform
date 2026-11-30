// 演示：记录整体拷贝 —— s2 ← s1 得到的是副本，修改 s2 的字段不影响 s1
function viz(s1Score, s2Score, changedField) {
  return {
    type: 'structcard',
    typeName: '学生',
    instances: [
      {
        label: 's1',
        fields: [
          { name: '姓名', value: '张三' },
          { name: '成绩', value: s1Score }
        ]
      },
      {
        label: 's2',
        fields: [
          { name: '姓名', value: '张三' },
          { name: '成绩', value: s2Score, changed: changedField === '成绩' }
        ]
      }
    ]
  }
}

export default {
  id: 'structCopy',
  chapter: '结构体',
  title: '记录的整体拷贝：副本而非别名',
  concepts: ['值拷贝', '记录赋值', '独立性'],
  pseudocode: [
    's1 ← 学生{姓名:"张三", 成绩:85}',
    's2 ← s1',
    's2.成绩 ← 95',
    '输出 s1.成绩, s2.成绩'
  ],
  languages: {
    c: [
      'struct Student s1 = {"张三", 85};',
      'struct Student s2 = s1;',
      's2.score = 95;',
      'printf("%d %d", s1.score, s2.score);'
    ],
    python: [
      's1 = {"姓名": "张三", "成绩": 85}',
      's2 = s1.copy()',
      's2["成绩"] = 95',
      'print(s1["成绩"], s2["成绩"])'
    ]
  },
  lineMap: {
    pseudo: [0, 1, 2, 3],
    c: [0, 1, 2, 3],
    python: [0, 1, 2, 3]
  },
  steps: [
    {
      line: 0,
      vars: { s1: '{姓名:"张三", 成绩:85}' },
      viz: viz(85, null, null),
      narration: '创建记录 s1：姓名张三，成绩 85。',
      log: 's1 ← 学生{姓名:"张三", 成绩:85}'
    },
    {
      line: 1,
      vars: { s1: '{姓名:"张三", 成绩:85}', s2: '{姓名:"张三", 成绩:85}' },
      viz: viz(85, 85, null),
      narration: 's2 ← s1：把整条记录复制一份。s1 和 s2 是两个独立的记录，各自拥有自己的字段。',
      log: 's2 ← s1（整体拷贝）'
    },
    {
      line: 2,
      vars: { s1: '{姓名:"张三", 成绩:85}', s2: '{姓名:"张三", 成绩:95}' },
      viz: viz(85, 95, '成绩'),
      narration: '修改 s2.成绩 ← 95：只改动副本 s2 的字段，s1 的成绩仍然是 85。',
      log: 's2.成绩 ← 95'
    },
    {
      line: 3,
      vars: { s1: '{姓名:"张三", 成绩:85}', s2: '{姓名:"张三", 成绩:95}' },
      viz: viz(85, 95, null),
      narration: '输出 s1.成绩 = 85，s2.成绩 = 95。和简单变量赋值一样，记录赋值也是值的拷贝。',
      log: '输出: 85, 95'
    },
    {
      line: null,
      vars: { s1: '{姓名:"张三", 成绩:85}', s2: '{姓名:"张三", 成绩:95}' },
      viz: viz(85, 95, null),
      narration: '延伸：C 语言中把结构体传给函数默认是整体拷贝；传地址（指针）才能修改原记录。Python 中直接 s2 = s1 会得到别名，需要 copy()。',
      log: '结束'
    }
  ]
}
