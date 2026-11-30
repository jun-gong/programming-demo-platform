// 演示：记录（结构体）基础 —— 定义、创建、字段访问与修改
// 语言无关口径：伪代码用"记录"，C 映射 struct，Python 映射 dict/dataclass
function viz(fields, changedField) {
  return {
    type: 'structcard',
    typeName: '学生',
    instances: [{
      label: 's',
      fields: fields.map(f => ({ ...f, changed: f.name === changedField }))
    }]
  }
}

export default {
  id: 'structBasic',
  chapter: '结构体',
  title: '记录基础：把不同类型的数据打包',
  concepts: ['记录/结构体', '字段', '成员访问'],
  pseudocode: [
    '记录 学生 { 姓名, 年龄, 成绩 }',
    's ← 学生{姓名:"张三", 年龄:18, 成绩:85}',
    '输出 s.姓名',
    's.成绩 ← 92',
    '输出 s.成绩'
  ],
  languages: {
    c: [
      'struct Student { char name[20]; int age; int score; };',
      'struct Student s = {"张三", 18, 85};',
      'printf("%s", s.name);',
      's.score = 92;',
      'printf("%d", s.score);'
    ],
    python: [
      's = {"姓名": "张三", "年龄": 18, "成绩": 85}',
      's = {"姓名": "张三", "年龄": 18, "成绩": 85}',
      'print(s["姓名"])',
      's["成绩"] = 92',
      'print(s["成绩"])'
    ]
  },
  lineMap: {
    pseudo: [0, 1, 2, 3, 4],
    c: [0, 1, 2, 3, 4],
    python: [0, 0, 1, 2, 3]
  },
  steps: [
    {
      line: 0,
      vars: {},
      viz: { type: 'structcard', typeName: '学生', instances: [] },
      narration: '定义记录类型"学生"：它包含姓名、年龄、成绩三个字段。记录把不同类型的数据打包成一个有名字的整体。',
      log: '定义记录 学生'
    },
    {
      line: 1,
      vars: { s: '{姓名:"张三", 年龄:18, 成绩:85}' },
      viz: viz([{ name: '姓名', value: '张三' }, { name: '年龄', value: 18 }, { name: '成绩', value: 85 }]),
      narration: '创建记录变量 s，一次性填入三个字段。在 C 中这对应 struct Student s；在 Python 中常用 dict 或 dataclass。',
      log: 's ← 学生{姓名:"张三", 年龄:18, 成绩:85}'
    },
    {
      line: 2,
      vars: { s: '{姓名:"张三", 年龄:18, 成绩:85}' },
      viz: viz([{ name: '姓名', value: '张三' }, { name: '年龄', value: 18 }, { name: '成绩', value: 85 }]),
      narration: '用 s.姓名 访问字段，得到"张三"。点号表示"取某条记录的某个字段"。',
      log: '输出: 张三'
    },
    {
      line: 3,
      vars: { s: '{姓名:"张三", 年龄:18, 成绩:92}' },
      viz: viz([{ name: '姓名', value: '张三' }, { name: '年龄', value: 18 }, { name: '成绩', value: 92 }], '成绩'),
      narration: '执行 s.成绩 ← 92：只修改"成绩"这个字段，姓名和年龄保持不变。',
      log: 's.成绩 ← 92'
    },
    {
      line: 4,
      vars: { s: '{姓名:"张三", 年龄:18, 成绩:92}' },
      viz: viz([{ name: '姓名', value: '张三' }, { name: '年龄', value: 18 }, { name: '成绩', value: 92 }]),
      narration: '输出 s.成绩 = 92。记录的优势：相关信息放在一起，用字段名而不是下标访问，语义更清晰。',
      log: '输出: 92'
    },
    {
      line: null,
      vars: { s: '{姓名:"张三", 年龄:18, 成绩:92}' },
      viz: viz([{ name: '姓名', value: '张三' }, { name: '年龄', value: 18 }, { name: '成绩', value: 92 }]),
      narration: '小结：记录 = 有名字的数据包；字段有名字，访问用 记录名.字段名。',
      log: '结束'
    }
  ]
}
