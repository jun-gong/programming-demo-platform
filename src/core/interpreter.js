/**
 * 受限伪代码解释器（阶段 2）
 *
 * 把编辑器中的伪代码解析为 AST，再逐步执行并生成与演示脚本完全相同格式的步骤：
 *   { line, vars, viz: { type: 'trace', ... }, narration, log }
 * 因此播放器、变量监视、讲解栏可以原样复用。
 *
 * 支持语法（中英文关键字均可）：
 *   赋值        x ← 表达式   /   x = 表达式   /   a[i] ← 表达式
 *   输出        output 表达式 / print 表达式 / 输出 表达式
 *   条件        if 条件 then ... else ... end  /  若 条件 则 ... 否则 ... 结束
 *   循环        for i ← 1 to n ... end         /  循环 i ← 1 到 n ... 结束
 *   while       while 条件 do ... end          /  当 条件 时 ... 结束
 *   数组        [1, 2, 3]、a[i]
 *   内置函数    len(a) / floor(x) / abs(x)（也可用中文名）
 *   注释        // 或 # 开头
 */

const KEYWORDS = {
  if: ['if', '若'],
  then: ['then', '则'],
  else: ['else', '否则'],
  end: ['end', '结束', 'endif', 'endfor', 'endwhile', '结束若', '结束循环', '结束当'],
  for: ['for', '循环'],
  from: ['from', '从'],
  to: ['to', '到'],
  while: ['while', '当'],
  do: ['do', '时'],
  output: ['output', 'print', '输出']
}

const ASSIGN_OPS = ['←', '<-', '=']
const COMPARE_OPS = ['>', '<', '>=', '<=', '==', '!=', '≠']

function isWord(token, variants) {
  return token && token.type === 'word' && variants.includes(token.value)
}

function tokenize(line) {
  const tokens = []
  let i = 0
  while (i < line.length) {
    const ch = line[i]
    if (/\s/.test(ch)) { i++; continue }

    const two = line.slice(i, i + 2)
    if (['<=', '>=', '==', '!=', '≠', '←', '<-'].includes(two)) {
      tokens.push({ type: 'op', value: two })
      i += 2
      continue
    }

    if (/[0-9]/.test(ch)) {
      const match = /^\d+(\.\d+)?/.exec(line.slice(i))
      tokens.push({ type: 'number', value: match[0] })
      i += match[0].length
      continue
    }

    if (ch === '"' || ch === "'") {
      let j = i + 1
      while (j < line.length && line[j] !== ch) j++
      if (j >= line.length) throw new Error('字符串缺少结束引号')
      tokens.push({ type: 'string', value: line.slice(i + 1, j) })
      i = j + 1
      continue
    }

    if ('+-*/()[],=<>←≠'.includes(ch)) {
      tokens.push({ type: 'op', value: ch })
      i++
      continue
    }

    const match = /^[\p{L}\p{N}_]+/u.exec(line.slice(i))
    if (match) {
      tokens.push({ type: 'word', value: match[0] })
      i += match[0].length
      continue
    }

    throw new Error(`无法识别的字符「${ch}」`)
  }
  return tokens
}

function parseProgram(code) {
  const lines = code.split(/\r?\n/)
  const root = []
  const stack = [{ children: root, node: null }]

  lines.forEach((raw, lineIndex) => {
    const text = raw.split('//')[0].split('#')[0].trim()
    if (!text) return
    const tokens = tokenize(text)
    if (tokens.length === 0) return
    const first = tokens[0]
    const frame = stack[stack.length - 1]

    if (isWord(first, KEYWORDS.if)) {
      const thenIndex = tokens.findIndex(t => isWord(t, KEYWORDS.then))
      const cond = tokens.slice(1, thenIndex === -1 ? undefined : thenIndex)
      const node = { type: 'if', line: lineIndex, source: text, cond, then: [], else: [] }
      frame.children.push(node)
      stack.push({ children: node.then, node })
    } else if (isWord(first, KEYWORDS.while)) {
      const doIndex = tokens.findIndex(t => isWord(t, KEYWORDS.do))
      const cond = tokens.slice(1, doIndex === -1 ? undefined : doIndex)
      const node = { type: 'while', line: lineIndex, source: text, cond, body: [] }
      frame.children.push(node)
      stack.push({ children: node.body, node })
    } else if (isWord(first, KEYWORDS.for)) {
      const toIndex = tokens.findIndex(t => isWord(t, KEYWORDS.to))
      const variable = tokens[1]?.value
      if (!variable || toIndex === -1) throw new Error(`第 ${lineIndex + 1} 行：for 应写作 for i ← 1 to n`)
      let start = 2
      if (tokens[start]?.type === 'word' && isWord(tokens[start], KEYWORDS.from)) start++
      if (tokens[start]?.type === 'op' && ASSIGN_OPS.includes(tokens[start].value)) start++
      const node = {
        type: 'for',
        line: lineIndex,
        source: text,
        var: variable,
        from: tokens.slice(start, toIndex),
        to: tokens.slice(toIndex + 1),
        body: []
      }
      frame.children.push(node)
      stack.push({ children: node.body, node })
    } else if (isWord(first, KEYWORDS.else)) {
      if (!frame.node || frame.node.type !== 'if') {
        throw new Error(`第 ${lineIndex + 1} 行：else 必须跟在 if 之后`)
      }
      frame.children = frame.node.else
    } else if (isWord(first, KEYWORDS.end)) {
      if (stack.length === 1) throw new Error(`第 ${lineIndex + 1} 行：多余的 end`)
      stack.pop()
    } else if (isWord(first, KEYWORDS.output)) {
      frame.children.push({
        type: 'output', line: lineIndex, source: text, expr: tokens.slice(1)
      })
    } else {
      const assignIndex = tokens.findIndex(
        t => t.type === 'op' && ASSIGN_OPS.includes(t.value)
      )
      if (assignIndex <= 0) {
        throw new Error(`第 ${lineIndex + 1} 行：无法解析「${text}」`)
      }
      frame.children.push({
        type: 'assign',
        line: lineIndex,
        source: text,
        target: tokens.slice(0, assignIndex),
        expr: tokens.slice(assignIndex + 1)
      })
    }
  })

  if (stack.length !== 1) throw new Error('存在未闭合的块：缺少 end')
  return root
}

function compareValues(a, op, b) {
  switch (op) {
    case '>': return a > b ? 1 : 0
    case '<': return a < b ? 1 : 0
    case '>=': return a >= b ? 1 : 0
    case '<=': return a <= b ? 1 : 0
    case '==': return a === b ? 1 : 0
    case '!=':
    case '≠': return a !== b ? 1 : 0
    default: return 0
  }
}

function evalExpression(tokens, env) {
  let pos = 0
  const peek = () => tokens[pos]
  const take = () => tokens[pos++]

  function primary() {
    const token = take()
    if (!token) throw new Error('表达式不完整')

    if (token.type === 'number') return Number(token.value)
    if (token.type === 'string') return token.value
    if (token.type === 'op' && token.value === '-') return -primary()
    if (token.type === 'op' && token.value === '+') return primary()

    if (token.type === 'op' && token.value === '(') {
      const value = comparison()
      const close = take()
      if (!close || close.value !== ')') throw new Error('缺少右括号')
      return value
    }

    if (token.type === 'op' && token.value === '[') {
      const array = []
      while (peek() && !(peek().type === 'op' && peek().value === ']')) {
        array.push(comparison())
        if (peek()?.type === 'op' && peek().value === ',') take()
        else break
      }
      const close = take()
      if (!close || close.value !== ']') throw new Error('数组缺少右括号 ]')
      return array
    }

    if (token.type === 'word') {
      if (peek()?.type === 'op' && peek().value === '(') {
        take()
        const arg = comparison()
        const close = take()
        if (!close || close.value !== ')') throw new Error('函数调用缺少右括号 )')
        const name = token.value.toLowerCase()
        if (name === 'len' || name === '长度') {
          return Array.isArray(arg) ? arg.length : String(arg).length
        }
        if (name === 'floor' || name === '取整') return Math.floor(arg)
        if (name === 'abs' || name === '绝对值') return Math.abs(arg)
        throw new Error(`未知函数「${token.value}」`)
      }

      let value = env.get(token.value)
      if (value === undefined) throw new Error(`未定义的变量「${token.value}」`)
      if (peek()?.type === 'op' && peek().value === '[') {
        take()
        const index = comparison()
        const close = take()
        if (!close || close.value !== ']') throw new Error('缺少右括号 ]')
        if (!Array.isArray(value)) throw new Error(`「${token.value}」不是数组`)
        value = value[index]
        if (value === undefined) throw new Error(`下标越界：${token.value}[${index}]`)
      }
      return value
    }

    throw new Error(`无法解析的表达式片段「${token.value}」`)
  }

  function multiplicative() {
    let value = primary()
    while (peek()?.type === 'op' && ['*', '/'].includes(peek().value)) {
      const op = take().value
      const right = primary()
      if (op === '*') value = value * right
      else {
        if (right === 0) throw new Error('除数不能为 0')
        value = value / right
      }
    }
    return value
  }

  function additive() {
    let value = multiplicative()
    while (peek()?.type === 'op' && ['+', '-'].includes(peek().value)) {
      const op = take().value
      const right = multiplicative()
      value = op === '+' ? value + right : value - right
    }
    return value
  }

  function comparison() {
    let value = additive()
    while (peek()?.type === 'op' && COMPARE_OPS.includes(peek().value)) {
      const op = take().value
      const right = additive()
      value = compareValues(value, op, right)
    }
    return value
  }

  const result = comparison()
  if (pos < tokens.length) throw new Error(`表达式末尾有多余内容「${tokens[pos].value}」`)
  return result
}

function assignTarget(targetTokens, value, env) {
  const name = targetTokens[0]?.value
  if (!name) throw new Error('赋值目标错误')
  if (targetTokens.length === 1) {
    env.set(name, value)
    return name
  }
  if (targetTokens[1]?.type === 'op' && targetTokens[1].value === '[') {
    const index = evalExpression(targetTokens.slice(2, -1), env)
    const array = env.get(name)
    if (!Array.isArray(array)) throw new Error(`「${name}」不是数组`)
    array[index] = value
    return `${name}[${index}]`
  }
  throw new Error('赋值目标只支持变量或数组元素 a[i]')
}

export function formatValue(value) {
  if (Array.isArray(value)) return '[' + value.join(', ') + ']'
  if (typeof value === 'number') {
    return Number.isInteger(value) ? String(value) : String(Number(value.toFixed(4)))
  }
  return String(value)
}

/**
 * 运行伪代码，返回 { steps, error }。
 * 出错时 steps 保留已生成的步骤，便于定位问题。
 */
export function runProgram(code) {
  const env = new Map()
  const output = []
  const events = []
  const steps = []
  const MAX_STEPS = 800

  function snapshotVars() {
    return Object.fromEntries(env)
  }
  function snapshotArrays() {
    return Object.fromEntries([...env].filter(([, value]) => Array.isArray(value)))
  }
  function buildStep(node, narration) {
    return {
      line: node ? node.line : null,
      vars: snapshotVars(),
      viz: {
        type: 'trace',
        events: events.slice(-8),
        output: [...output],
        arrays: snapshotArrays()
      },
      narration,
      log: node ? node.source : ''
    }
  }
  function record(node, text) {
    events.push({ line: node.line + 1, text })
    if (events.length > 40) events.shift()
  }
  function ensureLimit() {
    if (steps.length > MAX_STEPS) throw new Error('执行步数过多，可能存在死循环')
  }

  try {
    const ast = parseProgram(code)

    function* execute(nodes) {
      for (const node of nodes) {
        if (node.type === 'assign') {
          const value = evalExpression(node.expr, env)
          const target = assignTarget(node.target, value, env)
          record(node, `${target} ← ${formatValue(value)}`)
          yield buildStep(node, `执行赋值：${node.source} → ${target} 现在是 ${formatValue(value)}`)
        } else if (node.type === 'output') {
          const value = evalExpression(node.expr, env)
          output.push(formatValue(value))
          record(node, `输出 ${formatValue(value)}`)
          yield buildStep(node, `执行输出：${node.source} → 输出 ${formatValue(value)}`)
        } else if (node.type === 'if') {
          const condition = evalExpression(node.cond, env)
          record(node, `判断「${node.source}」→ ${condition ? '真' : '假'}`)
          yield buildStep(node, `判断条件「${node.source}」：结果为${condition ? '真' : '假'}，进入${condition ? 'then' : 'else'}分支`)
          yield* execute(condition ? node.then : node.else)
        } else if (node.type === 'while') {
          let guard = 0
          while (true) {
            const condition = evalExpression(node.cond, env)
            record(node, `判断「${node.source}」→ ${condition ? '真' : '假'}`)
            yield buildStep(node, `循环条件「${node.source}」：${condition ? '成立，继续循环' : '不成立，退出循环'}`)
            if (!condition) break
            yield* execute(node.body)
            if (++guard > 500) throw new Error('while 循环次数过多，可能缺少退出条件')
          }
        } else if (node.type === 'for') {
          const from = evalExpression(node.from, env)
          const to = evalExpression(node.to, env)
          env.set(node.var, from)
          let guard = 0
          while (env.get(node.var) <= to) {
            record(node, `循环变量 ${node.var} = ${env.get(node.var)}，条件成立`)
            yield buildStep(node, `第 ${env.get(node.var) - from + 1} 次循环：${node.var} = ${env.get(node.var)} ≤ ${to}，进入循环体`)
            yield* execute(node.body)
            env.set(node.var, env.get(node.var) + 1)
            if (++guard > 500) throw new Error('for 循环次数过多')
          }
          record(node, `循环变量 ${node.var} = ${env.get(node.var)}，退出循环`)
          yield buildStep(node, `${node.var} = ${env.get(node.var)} > ${to}，循环结束`)
        }
      }
    }

    for (const step of execute(ast)) {
      ensureLimit()
      steps.push(step)
    }
    const final = buildStep(null, '程序执行结束。可在执行轨迹中回看每一步的变化。')
    final.log = '结束'
    steps.push(final)
    return { steps, error: '' }
  } catch (error) {
    return { steps, error: error.message || String(error) }
  }
}
