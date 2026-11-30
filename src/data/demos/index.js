import variables from './variables.js'
import branch from './branch.js'
import loop from './loop.js'
import array from './array.js'
import func from './func.js'
import recursion from './recursion.js'
import bubble from './bubble.js'
import binarySearch from './binarySearch.js'
import pointerBasic from './pointerBasic.js'
import pointerArray from './pointerArray.js'
import pointerParam from './pointerParam.js'

export const allDemos = [
  variables, branch, loop, array, func, recursion, bubble, binarySearch,
  pointerBasic, pointerArray, pointerParam
]

export const chapters = [
  { id: 'ch-vars', title: '变量与数据类型', demos: [variables] },
  { id: 'ch-branch', title: '分支结构', demos: [branch] },
  { id: 'ch-loop', title: '循环结构', demos: [loop] },
  { id: 'ch-array', title: '数组与字符串', demos: [array] },
  { id: 'ch-func', title: '函数与递归', demos: [func, recursion] },
  { id: 'ch-algo', title: '基础算法', demos: [bubble, binarySearch] },
  { id: 'ch-pointer', title: '指针', demos: [pointerBasic, pointerArray, pointerParam] }
]
