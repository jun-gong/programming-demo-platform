// 演示 2：分支判断 —— 多路分支只会走其中一条路径，然后汇合

// 流程图节点：box（矩形）或 diamond（菱形），坐标为 SVG 像素
const nodes = [
  { id: 'start', type: 'box', x: 190, y: 10, w: 80, h: 34, label: '开始' },
  { id: 'cond1', type: 'diamond', cx: 230, cy: 105, rx: 85, ry: 42, label: 'score ≥ 90 ?' },
  { id: 'yes1', type: 'box', x: 40, y: 170, w: 100, h: 34, label: '等级 ← 优秀' },
  { id: 'cond2', type: 'diamond', cx: 230, cy: 200, rx: 85, ry: 42, label: 'score ≥ 60 ?' },
  { id: 'yes2', type: 'box', x: 40, y: 285, w: 100, h: 34, label: '等级 ← 及格' },
  { id: 'no2', type: 'box', x: 200, y: 285, w: 100, h: 34, label: '等级 ← 不及格' },
  { id: 'output', type: 'box', x: 160, y: 375, w: 110, h: 34, label: '输出等级' },
  { id: 'end', type: 'box', x: 190, y: 450, w: 80, h: 34, label: '结束' }
]

const edges = [
  { points: [[230, 44], [230, 63]] },
  { points: [[145, 105], [90, 105], [90, 170]], label: '是', labelX: 110, labelY: 98 },
  { points: [[230, 147], [230, 158]], label: '否', labelX: 244, labelY: 154 },
  { points: [[90, 204], [90, 392], [160, 392]] },
  { points: [[145, 200], [90, 200], [90, 285]], label: '是', labelX: 110, labelY: 193 },
  { points: [[230, 242], [250, 285]], label: '否', labelX: 246, labelY: 266 },
  { points: [[90, 319], [90, 392], [160, 392]] },
  { points: [[250, 319], [250, 392], [270, 392]] },
  { points: [[215, 409], [230, 450]] }
]

export default {
  id: 'branch',
  chapter: '分支结构',
  title: '分支判断：成绩等级的多路选择',
  concepts: ['条件', 'if-else', '路径选择'],
  pseudocode: [
    'score ← 75',
    '若 score ≥ 90',
    '    等级 ← "优秀"',
    '否则若 score ≥ 60',
    '    等级 ← "及格"',
    '否则',
    '    等级 ← "不及格"',
    '输出 等级'
  ],
  languages: {
    c: [
      'int score = 75;',
      'if (score >= 90) {',
      '    grade = "优秀";',
      '} else if (score >= 60) {',
      '    grade = "及格";',
      '} else {',
      '    grade = "不及格";',
      '}',
      'printf("%s", grade);'
    ],
    python: [
      'score = 75',
      'if score >= 90:',
      '    grade = "优秀"',
      'elif score >= 60:',
      '    grade = "及格"',
      'else:',
      '    grade = "不及格"',
      'print(grade)'
    ]
  },
  lineMap: {
    pseudo: [0, 1, 2, 3, 4, 5, 6, 7],
    c: [0, 1, 2, 3, 4, 5, 6, 8], // C 语言多了一行收尾大括号
    python: [0, 1, 2, 3, 4, 5, 6, 7]
  },
  steps: [
    {
      line: null,
      vars: { score: 75 },
      viz: { type: 'flowchart', nodes, edges, active: 'start' },
      narration: '已知 score = 75，从"开始"进入判断流程。注意：下面的判断会依次进行，但只会执行一条分支。',
      log: '开始：score = 75'
    },
    {
      line: 1,
      vars: { score: 75 },
      viz: { type: 'flowchart', nodes, edges, active: 'cond1' },
      narration: '第一个条件：75 ≥ 90 吗？结果为假，沿"否"路径继续判断。',
      log: '75 ≥ 90 → 假'
    },
    {
      line: 3,
      vars: { score: 75 },
      viz: { type: 'flowchart', nodes, edges, active: 'cond2' },
      narration: '第二个条件：75 ≥ 60 吗？结果为真，进入"及格"分支。',
      log: '75 ≥ 60 → 真'
    },
    {
      line: 4,
      vars: { score: 75, 等级: '及格' },
      viz: { type: 'flowchart', nodes, edges, active: 'yes2' },
      skipped: [2, 5, 6],
      narration: '把"及格"赋给等级变量。灰掉的"优秀"和"不及格"分支被跳过，不会执行。',
      log: '等级 ← "及格"'
    },
    {
      line: 7,
      vars: { score: 75, 等级: '及格' },
      viz: { type: 'flowchart', nodes, edges, active: 'output' },
      skipped: [2, 5, 6],
      narration: '不同分支在此汇合到公共出口，输出等级：及格。',
      log: '输出: 及格'
    },
    {
      line: null,
      vars: { score: 75, 等级: '及格' },
      viz: { type: 'flowchart', nodes, edges, active: 'end' },
      skipped: [2, 5, 6],
      narration: '多路分支的特点：条件按顺序判断，命中后执行对应语句，然后跳过其余分支。',
      log: '结束'
    }
  ]
}
