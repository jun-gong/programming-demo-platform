/**
 * 受限伪代码解释器（阶段 2 + 扩展）
 *
 * 把编辑器中的伪代码解析为 AST，再逐步执行并生成与演示脚本完全相同格式的步骤：
 *   { line, vars, viz: { type: 'trace', ... }, narration, log }
 * 因此播放器、变量监视、讲解栏可以原样复用。
 *
 * 支持语法（中英文关键字均可）：
 *   赋值        x ← 表达式 / a[i] ← 值 / s.字段 ← 值 / a[i].字段 ← 值
 *   输出        output / print / 输出 表达式
 *   条件        if 条件 then … else … end   /   若 条件 则 … 否则 … 结束
 *   循环        for i ← 1 to n … end        /   循环 i ← 1 到 n … 结束
 *               while 条件 do … end         /   当 条件 时 … 结束
 *   循环控制    break / 跳出；continue / 继续
 *   记录        record 学生 { 姓名, 成绩 }  /  记录 学生 { … }
 *               学生{姓名:"张三", 成绩:85}；访问 s.成绩；记录数组 a[i].成绩
 *   内置函数    len / floor / abs（也支持中文名）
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
  output: ['output', 'print', '输出'],
  record: ['record', '记录', 'struct', '类型'],
  brk: ['break', '跳出'],
  cont: ['continue', '继续']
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

    if ('+-*/()[],=<>←≠{}:.'.includes(ch)) {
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

function parseProgram(code, types) {
  const lines = code.split(/\r?\n/)
  const root = []
  const stack = [{ children: root, node: null, isLoop: false }]
  let loopDepth = 0

  lines.forEach((raw, lineIndex) => {
    const text = raw.split('//')[0].split('#')[0].trim()
    if (!text) return
    const tokens = tokenize(text)
    if (tokens.length === 0) return
    const first = tokens[0]
    const frame = stack[stack.length - 1]

    if (isWord(first, KEYWORDS.record)) {
      const typeName = tokens[1]?.value
      const open = tokens.findIndex(t => t.type === 'op' && t.value === '{')
      const close = tokens.findIndex(t => t.type === 'op' && t.value === '}')
      if (!typeName || open === -1 || close === -1 || close < open) {
        throw new Error(`第 ${lineIndex + 1} 行：记录定义应写作 记录 名称 { 字段1, 字段2 }`)
      }
      const fields = tokens.slice(open + 1, close)
        .filter(t => t.type === 'word')
        .map(t => t.value)
      types.set(typeName, fields)
      frame.children.push({ type: 'record', line: lineIndex, source: text, typeName, fields })
    } else if (isWord(first, KEYWORDS.brk)) {
      if (loopDepth === 0) throw new Error(`第 ${lineIndex + 1} 行：break 只能用在循环中`)
      frame.children.push({ type: 'break', line: lineIndex, source: text })
    } else if (isWord(first, KEYWORDS.cont)) {
      if (loopDepth === 0) throw new Error(`第 ${lineIndex + 1} 行：continue 只能用在循环中`)
      frame.children.push({ type: 'continue', line: lineIndex, source: text })
    } else if (isWord(first, KEYWORDS.if)) {
      const thenIndex = tokens.findIndex(t => isWord(t, KEYWORDS.then))
      const cond = tokens.slice(1, thenIndex === -1 ? undefined : thenIndex)
      const node = { type: 'if', line: lineIndex, source: text, cond, then: [], else: [] }
      frame.children.push(node)
      stack.push({ children: node.then, node, isLoop: false })
    } else if (isWord(first, KEYWORDS.while)) {
      const doIndex = tokens.findIndex(t => isWord(t, KEYWORDS.do))
      const cond = tokens.slice(1, doIndex === -1 ? undefined : doIndex)
      const node = { type: 'while', line: lineIndex, source: text, cond, body: [] }
      frame.children.push(node)
      loopDepth++
      stack.push({ children: node.body, node, isLoop: true })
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
      loopDepth++
      stack.push({ children: node.body, node, isLoop: true })
    } else if (isWord(first, KEYWORDS.else)) {
      if (!frame.node || frame.node.type !== 'if') {
        throw new Error(`第 ${lineIndex + 1} 行：else 必须跟在 if 之后`)
      }
      frame.children = frame.node.else
    } else if (isWord(first, KEYWORDS.end)) {
      if (stack.length === 1) throw new Error(`第 ${lineIndex + 1} 行：多余的 end`)
      if (stack[stack.length - 1].isLoop) loopDepth--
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

function makeRecord(typeName, fields) {
  return { __record: true, __type: typeName, ...fields }
}
function isRecord(value) {
  return !!value && typeof value === 'object' && value.__record === true
}

export function formatValue(value) {
  if (isRecord(value)) {
    const fields = Object.entries(value)
      .filter(([key]) => !key.startsWith('__'))
      .map(([key, item]) => `${key}: ${formatValue(item)}`)
    return `${value.__type}{${fields.join(', ')}}`
  }
  if (Array.isArray(value)) return '[' + value.map(formatValue).join(', ') + ']'
  if (typeof value === 'number') {
    return Number.isInteger(value) ? String(value) : String(Number(value.toFixed(4)))
  }
  return String(value)
}

function evalExpression(tokens, env, types) {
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
      // 记录字面量：学生{姓名:"张三", 成绩:85}
      if (peek()?.type === 'op' && peek().value === '{') {
        const typeName = token.value
        if (!types.has(typeName)) throw new Error(`未定义的记录类型「${typeName}」`)
        take() // {
        const record = makeRecord(typeName, {})
        while (peek() && !(peek().type === 'op' && peek().value === '}')) {
          const fieldToken = take()
          const colon = take()
          if (!colon || colon.value !== ':') throw new Error('记录字段应写作 字段名: 值')
          record[fieldToken.value] = comparison()
          if (peek()?.type === 'op' && peek().value === ',') take()
          else break
        }
        const close = take()
        if (!close || close.value !== '}') throw new Error('记录字面量缺少右括号 }')
        return record
      }

      // 内置函数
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

      // 变量，后可接 [下标] 或 .字段
      const name = token.value
      let value = env.get(name)
      if (value === undefined) throw new Error(`未定义的变量「${name}」`)
      while (peek()?.type === 'op' && ['[', '.'].includes(peek().value)) {
        const op = take().value
        if (op === '[') {
          const index = comparison()
          const close = take()
          if (!close || close.value !== ']') throw new Error('缺少右括号 ]')
          if (!Array.isArray(value)) throw new Error(`「${name}」不是数组`)
          value = value[index]
          if (value === undefined) throw new Error(`下标越界：${name}[${index}]`)
        } else {
          const fieldToken = take()
          if (!isRecord(value)) throw new Error(`「${name}」不是记录，不能用 .字段 访问`)
          if (!(fieldToken.value in value)) {
            throw new Error(`记录「${name}」没有字段「${fieldToken.value}」`)
          }
          value = value[fieldToken.value]
        }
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

  // s.字段 ← 值
  if (targetTokens[1]?.value === '.') {
    const field = targetTokens[2]?.value
    const record = env.get(name)
    if (!isRecord(record)) throw new Error(`「${name}」不是记录`)
    if (!(field in record)) throw new Error(`记录「${name}」没有字段「${field}」`)
    record[field] = value
    return `${name}.${field}`
  }

  // a[i] ← 值 或 a[i].字段 ← 值（此时 i 需要 env 求值，见下方调用）
  if (targetTokens[1]?.value === '[') {
    const closeIndex = targetTokens.findIndex(
      (t, index) => index > 1 && t.type === 'op' && t.value === ']'
    )
    if (closeIndex === -1) throw new Error('赋值目标缺少 ]')
    return null // 由 assignTargetWithEnv 处理
  }

  throw new Error('赋值目标只支持变量、a[i]、s.字段、a[i].字段')
}

function assignTargetWithEnv(targetTokens, value, env, types) {
  const name = targetTokens[0]?.value
  if (targetTokens.length === 1 || targetTokens[1]?.value === '.') {
    return assignTarget(targetTokens, value, env)
  }
  if (targetTokens[1]?.value === '[') {
    const closeIndex = targetTokens.findIndex(
      (t, index) => index > 1 && t.type === 'op' && t.value === ']'
    )
    const index = evalExpression(targetTokens.slice(2, closeIndex), env, types)
    const array = env.get(name)
    if (!Array.isArray(array)) throw new Error(`「${name}」不是数组`)
    if (closeIndex === targetTokens.length - 1) {
      array[index] = value
      return `${name}[${index}]`
    }
    if (targetTokens[closeIndex + 1]?.value === '.') {
      const field = targetTokens[closeIndex + 2]?.value
      const record = array[index]
      if (!isRecord(record)) throw new Error(`「${name}[${index}]」不是记录`)
      if (!(field in record)) throw new Error(`记录没有字段「${field}」`)
      record[field] = value
      return `${name}[${index}].${field}`
    }
  }
  throw new Error('赋值目标格式错误')
}

/**
 * 运行伪代码，返回 { steps, error }。
 * 出错时 steps 保留已生成的步骤，便于定位问题。
 */
export function runProgram(code) {
  const env = new Map()
  const types = new Map()
  const output = []
  const events = []
  const steps = []
  const MAX_STEPS = 800
  const previousFields = new Map()

  function recordFields() {
    const result = []
    for (const [name, value] of env) {
      if (isRecord(value)) {
        result.push({
          label: name,
          typeName: value.__type,
          fields: Object.entries(value)
            .filter(([key]) => !key.startsWith('__'))
            .map(([key, item]) => ({ name: key, value: formatValue(item) }))
        })
      } else if (Array.isArray(value) && value.length > 0 && value.every(isRecord)) {
        value.forEach((item, index) => {
          result.push({
            label: `${name}[${index}]`,
            typeName: item.__type,
            fields: Object.entries(item)
              .filter(([key]) => !key.startsWith('__'))
              .map(([key, fieldValue]) => ({ name: key, value: formatValue(fieldValue) }))
          })
        })
      }
    }
    return result
  }

  function buildStep(node, narration) {
    const records = recordFields()
    records.forEach(item => {
      const previous = previousFields.get(item.label) || {}
      item.fields.forEach(field => {
        field.changed = previous[field.name] !== undefined && previous[field.name] !== field.value
      })
    })
    previousFields.clear()
    records.forEach(item => {
      previousFields.set(item.label, Object.fromEntries(item.fields.map(f => [f.name, f.value])))
    })

    return {
      line: node ? node.line : null,
      vars: Object.fromEntries([...env].map(([key, value]) => [key, formatValue(value)])),
      viz: {
        type: 'trace',
        events: events.slice(-8),
        output: [...output],
        arrays: Object.fromEntries(
          [...env]
            .filter(([, value]) => Array.isArray(value))
            .map(([key, value]) => [key, value.map(formatValue)])
        ),
        records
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
    const ast = parseProgram(code, types)

    function* execute(nodes) {
      for (const node of nodes) {
        if (node.type === 'break') {
          record(node, 'break：跳出循环')
          yield buildStep(node, '执行 break：立即跳出当前循环，后面的语句不再执行。')
          yield { __signal: 'break' }
          return
        }
        if (node.type === 'continue') {
          record(node, 'continue：进入下一次迭代')
          yield buildStep(node, '执行 continue：跳过循环体剩余语句，直接进入下一次迭代。')
          yield { __signal: 'continue' }
          return
        }
        if (node.type === 'record') {
          types.set(node.typeName, node.fields)
          record(node, `定义记录 ${node.typeName} {${node.fields.join(', ')}}`)
          yield buildStep(node, `定义记录类型「${node.typeName}」：包含字段 ${node.fields.join('、')}。`)
        } else if (node.type === 'assign') {
          const value = evalExpression(node.expr, env, types)
          const target = assignTargetWithEnv(node.target, value, env, types)
          record(node, `${target} ← ${formatValue(value)}`)
          yield buildStep(node, `执行赋值：${node.source} → ${target} 现在是 ${formatValue(value)}`)
        } else if (node.type === 'output') {
          const value = evalExpression(node.expr, env, types)
          output.push(formatValue(value))
          record(node, `输出 ${formatValue(value)}`)
          yield buildStep(node, `执行输出：${node.source} → 输出 ${formatValue(value)}`)
        } else if (node.type === 'if') {
          const condition = evalExpression(node.cond, env, types)
          record(node, `判断「${node.source}」→ ${condition ? '真' : '假'}`)
          yield buildStep(node, `判断条件「${node.source}」：结果为${condition ? '真' : '假'}，进入${condition ? 'then' : 'else'}分支`)
          yield* runBlock(condition ? node.then : node.else)
        } else if (node.type === 'while') {
          let guard = 0
          while (true) {
            const condition = evalExpression(node.cond, env, types)
            record(node, `判断「${node.source}」→ ${condition ? '真' : '假'}`)
            yield buildStep(node, `循环条件「${node.source}」：${condition ? '成立，继续循环' : '不成立，退出循环'}`)
            if (!condition) break
            let signal = null
            for (const item of runBlock(node.body)) {
              if (item.__signal) { signal = item.__signal; break }
              yield item
            }
            if (signal === 'break') break
            if (++guard > 500) throw new Error('while 循环次数过多，可能缺少退出条件')
          }
        } else if (node.type === 'for') {
          const from = evalExpression(node.from, env, types)
          const to = evalExpression(node.to, env, types)
          env.set(node.var, from)
          let guard = 0
          while (env.get(node.var) <= to) {
            record(node, `循环变量 ${node.var} = ${env.get(node.var)}，条件成立`)
            yield buildStep(node, `第 ${env.get(node.var) - from + 1} 次循环：${node.var} = ${env.get(node.var)} ≤ ${to}，进入循环体`)
            let signal = null
            for (const item of runBlock(node.body)) {
              if (item.__signal) { signal = item.__signal; break }
              yield item
            }
            if (signal === 'break') break
            env.set(node.var, env.get(node.var) + 1)
            if (++guard > 500) throw new Error('for 循环次数过多')
          }
          record(node, `循环变量 ${node.var} = ${env.get(node.var)}，退出循环`)
          yield buildStep(node, `${node.var} = ${env.get(node.var)} > ${to}，循环结束`)
        }
      }
    }

    function* runBlock(nodes) {
      for (const item of execute(nodes)) {
        if (item.__signal) {
          yield item
          return
        }
        yield item
      }
    }

    for (const item of runBlock(ast)) {
      if (item.__signal) continue
      ensureLimit()
      steps.push(item)
    }
    const final = buildStep(null, '程序执行结束。可在执行轨迹中回看每一步的变化。')
    final.log = '结束'
    steps.push(final)
    return { steps, error: '' }
  } catch (error) {
    return { steps, error: error.message || String(error) }
  }
}
