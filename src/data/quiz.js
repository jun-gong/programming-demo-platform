// 练习自测题库：选择 / 判断 / 填空，按章节分组
export const quizChapters = [
  { id: 'vars', title: '变量与赋值' },
  { id: 'branch', title: '分支结构' },
  { id: 'loop', title: '循环结构' },
  { id: 'array', title: '数组与字符串' },
  { id: 'func', title: '函数与递归' },
  { id: 'algo', title: '基础算法' },
  { id: 'struct', title: '结构体' }
]

export const questions = [
  {
    id: 'v1', chapter: 'vars', type: 'choice',
    q: '执行 a ← 3；b ← a；a ← 5 之后，b 的值是？',
    options: ['3', '5', '8', '不确定'], answer: '3',
    explain: '赋值是值的拷贝：b 得到的是 a 当时的值 3，之后修改 a 不影响 b。'
  },
  {
    id: 'v2', chapter: 'vars', type: 'bool',
    q: '判断题：赋值语句 b ← a 会让 b 成为 a 的别名，修改 a 时 b 会同步变化。',
    options: ['正确', '错误'], answer: '错误',
    explain: '错误。这是值拷贝，两个变量占据独立的存储空间。'
  },
  {
    id: 'b1', chapter: 'branch', type: 'choice',
    q: 'score = 75，执行「若 score ≥ 90 则优秀，否则若 score ≥ 60 则及格，否则不及格」，结果是？',
    options: ['优秀', '及格', '不及格', '三个都输出'], answer: '及格',
    explain: '75 ≥ 90 为假，继续判断 75 ≥ 60 为真，命中"及格"分支并跳过其余分支。'
  },
  {
    id: 'b2', chapter: 'branch', type: 'bool',
    q: '判断题：多路分支结构中，所有条件都成立的分支都会被执行。',
    options: ['正确', '错误'], answer: '错误',
    explain: '错误。一旦某个分支命中并执行，其余分支会被跳过，然后汇合到公共出口。'
  },
  {
    id: 'l1', chapter: 'loop', type: 'fill',
    q: '执行 sum ← 0；for i ← 1 to 5 循环体内 sum ← sum + i。循环结束后 sum = ？',
    answer: '15',
    explain: '1+2+3+4+5 = 15。循环体恰好执行 5 次。'
  },
  {
    id: 'l2', chapter: 'loop', type: 'choice',
    q: 'for i ← 1 to n 的循环体执行次数是（n ≥ 1）？',
    options: ['n 次', 'n-1 次', 'n+1 次', '无穷次'], answer: 'n 次',
    explain: 'i 依次取 1、2、…、n，共 n 个值，每取一个值执行一次循环体。'
  },
  {
    id: 'a1', chapter: 'array', type: 'fill',
    q: 'a ← [3, 7, 2, 9, 5]，则 a[2] 的值是？',
    answer: '2',
    explain: '数组下标从 0 开始：a[0]=3, a[1]=7, a[2]=2。'
  },
  {
    id: 'a2', chapter: 'array', type: 'choice',
    q: '数组元素在内存中通常如何存放？',
    options: ['随机分散存放', '连续存放', '按大小排序存放', '链式存放'], answer: '连续存放',
    explain: '数组元素连续存放，因此可以通过首地址 + 下标 × 元素大小直接算出地址，实现随机访问。'
  },
  {
    id: 'f1', chapter: 'func', type: 'choice',
    q: '递归函数能够正确结束的关键是？',
    options: ['必须有基线条件（终止条件）', '必须调用其他函数', '必须使用全局变量', '必须有返回值'], answer: '必须有基线条件（终止条件）',
    explain: '基线条件让递归在规模足够小时直接返回，不再调用自身，否则会无限递归。'
  },
  {
    id: 'f2', chapter: 'func', type: 'fill',
    q: '阶乘函数：fact(1)=1，fact(n)=n×fact(n-1)。fact(4) = ？',
    answer: '24',
    explain: 'fact(4)=4×fact(3)=4×3×2×1=24。'
  },
  {
    id: 'g1', chapter: 'algo', type: 'choice',
    q: '冒泡排序每一趟结束后，什么一定会成立？',
    options: ['整个数组有序', '当前未排序部分的最大值到达右端', '最小值到达左端', '元素全部交换过一次'], answer: '当前未排序部分的最大值到达右端',
    explain: '冒泡通过相邻比较交换，把未排序区间内最大的元素逐步"浮"到区间右端。'
  },
  {
    id: 'g2', chapter: 'algo', type: 'choice',
    q: '使用二分查找的前提条件是？',
    options: ['数组必须有序', '数组必须无序', '数组长度必须是偶数', '元素必须互不相同'], answer: '数组必须有序',
    explain: '二分查找每次排除一半区间，依赖"有序"这一前提来判断目标位于哪一侧。'
  },
  {
    id: 'lp1', chapter: 'loop', type: 'choice',
    q: 'while 循环中忘记更新循环变量（如 i ← i + 1），最可能发生什么？',
    options: ['死循环', '循环只执行一次', '立即报错', '结果变大'], answer: '死循环',
    explain: '条件永远不变就永远不会变成假，循环无法退出，形成死循环。'
  },
  {
    id: 'lp2', chapter: 'loop', type: 'bool',
    q: '判断题：想累加 1 到 n，却写成 for i ← 1 to n-1，会少算最后一项 n。',
    options: ['正确', '错误'], answer: '正确',
    explain: '这就是典型的"差一错误"：上界写成 n-1，循环变量只取到 n-1。'
  },
  {
    id: 's1', chapter: 'struct', type: 'choice',
    q: '要访问记录 s 中的"成绩"字段，正确的写法是？',
    options: ['s[成绩]', 's.成绩', '成绩.s', 's->成绩'], answer: 's.成绩',
    explain: '记录（结构体）用"记录名.字段名"访问成员，例如 s.成绩。'
  },
  {
    id: 's2', chapter: 'struct', type: 'fill',
    q: '执行 s1 ← 学生{成绩:85}；s2 ← s1；s2.成绩 ← 95 后，s1.成绩 = ？',
    answer: '85',
    explain: '记录赋值是整体拷贝，s2 是独立副本；修改 s2 的字段不会影响 s1。'
  },
  {
    id: 's3', chapter: 'struct', type: 'bool',
    q: '判断题：记录数组中，每个元素都可以是一条包含多个字段的记录。',
    options: ['正确', '错误'], answer: '正确',
    explain: '记录数组 = 数组 + 记录：用下标定位元素，再用字段名访问成员，如 学生表[i].成绩。'
  },
  {
    id: 's4', chapter: 'struct', type: 'choice',
    q: '伪代码中的"记录 { 姓名, 成绩 }"，在 C 语言中对应什么？',
    options: ['数组', 'struct 结构体', '函数', '指针'], answer: 'struct 结构体',
    explain: '语言无关口径下伪代码用"记录"讲概念，C 中对应 struct，Python 中常用 dict 或 dataclass。'
  }
]
