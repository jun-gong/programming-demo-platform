// 演示：记录数组 —— 数组的每个元素是一条记录，用字段名访问成员
function viz(currentIndex, bestIndex, records) {
  return {
    type: 'structarray',
    records,
    currentIndex,
    bestIndex,
    fields: ['姓名', '成绩']
  }
}
const records = [
  { 姓名: '张三', 成绩: 85 },
  { 姓名: '李四', 成绩: 92 },
  { 姓名: '王五', 成绩: 78 }
]

export default {
  id: 'structArray',
  chapter: '结构体',
  title: '记录数组：学生表与最高分',
  concepts: ['记录数组', '字段访问', '遍历'],
  pseudocode: [
    '学生表 ← [学生{姓名:"张三", 成绩:85},',
    '           学生{姓名:"李四", 成绩:92},',
    '           学生{姓名:"王五", 成绩:78}]',
    '最高分 ← 学生表[0].成绩',
    '优胜者 ← 学生表[0].姓名',
    'for i ← 1 to 2',
    '    若 学生表[i].成绩 > 最高分 则',
    '        最高分 ← 学生表[i].成绩',
    '        优胜者 ← 学生表[i].姓名',
    '输出 优胜者, 最高分'
  ],
  languages: {
    c: [
      'struct Student class[3] = {{"张三",85},',
      '                            {"李四",92},',
      '                            {"王五",78}};',
      'int best = class[0].score;',
      'char winner[20] = class[0].name;',
      'for (int i = 1; i < 3; i++) {',
      '    if (class[i].score > best) {',
      '        best = class[i].score;',
      '        strcpy(winner, class[i].name);',
      '    }',
      '}',
      'printf("%s %d", winner, best);'
    ],
    python: [
      'students = [{"姓名":"张三", "成绩":85},',
      '            {"姓名":"李四", "成绩":92},',
      '            {"姓名":"王五", "成绩":78}]',
      'best = students[0]["成绩"]',
      'winner = students[0]["姓名"]',
      'for i in range(1, 3):',
      '    if students[i]["成绩"] > best:',
      '        best = students[i]["成绩"]',
      '        winner = students[i]["姓名"]',
      'print(winner, best)'
    ]
  },
  lineMap: {
    pseudo: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    c: [0, 1, 2, 3, 4, 5, 6, 7, 8, 11],
    python: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
  },
  steps: [
    {
      line: 0,
      vars: { 学生表: '[张三/85, 李四/92, 王五/78]' },
      viz: viz(null, null, records),
      narration: '把 3 条学生记录放进数组：学生表的每个元素都是一条完整记录，包含姓名和成绩两个字段。',
      log: '创建记录数组 学生表'
    },
    {
      line: 3,
      vars: { 学生表: '[张三/85, 李四/92, 王五/78]', 最高分: 85, 优胜者: '张三' },
      viz: viz(null, 0, records),
      narration: '先假设第 0 条记录是擂主：最高分 85，优胜者张三。访问方式是 学生表[0].成绩。',
      log: '最高分 ← 85，优胜者 ← 张三'
    },
    {
      line: 5,
      vars: { 学生表: '[张三/85, 李四/92, 王五/78]', 最高分: 85, 优胜者: '张三', i: 1 },
      viz: viz(1, 0, records),
      narration: 'i ← 1：用第 1 条记录（李四）挑战擂主。',
      log: 'i ← 1'
    },
    {
      line: 6,
      vars: { 学生表: '[张三/85, 李四/92, 王五/78]', 最高分: 85, 优胜者: '张三', i: 1 },
      viz: viz(1, 0, records),
      narration: '比较 学生表[1].成绩 = 92 与最高分 85：92 > 85 成立。',
      log: '92 > 85 → 真'
    },
    {
      line: 7,
      vars: { 学生表: '[张三/85, 李四/92, 王五/78]', 最高分: 92, 优胜者: '李四', i: 1 },
      viz: viz(1, 1, records),
      narration: '更新擂主：最高分 ← 92，优胜者 ← 李四。',
      log: '最高分 ← 92，优胜者 ← 李四'
    },
    {
      line: 5,
      vars: { 学生表: '[张三/85, 李四/92, 王五/78]', 最高分: 92, 优胜者: '李四', i: 2 },
      viz: viz(2, 1, records),
      narration: 'i ← 2：用第 2 条记录（王五）挑战。',
      log: 'i ← 2'
    },
    {
      line: 6,
      vars: { 学生表: '[张三/85, 李四/92, 王五/78]', 最高分: 92, 优胜者: '李四', i: 2 },
      viz: viz(2, 1, records),
      narration: '78 > 92 为假，擂主不变。',
      log: '78 > 92 → 假'
    },
    {
      line: 9,
      vars: { 学生表: '[张三/85, 李四/92, 王五/78]', 最高分: 92, 优胜者: '李四', i: 2 },
      viz: viz(null, 1, records),
      narration: '遍历结束：输出优胜者李四，最高分 92。',
      log: '输出: 李四 92'
    },
    {
      line: null,
      vars: { 学生表: '[张三/85, 李四/92, 王五/78]', 最高分: 92, 优胜者: '李四', i: 2 },
      viz: viz(null, 1, records),
      narration: '小结：记录数组 = 数组的每个元素是一条记录；访问用 学生表[i].成绩，兼具下标遍历和字段语义。',
      log: '结束'
    }
  ]
}
