// Lab 1 类型基础：把 5 段 JS 改成显式类型标注

// ① 三个变量显式标注 string / number / boolean
export let movieTitle: string = '哪吒之魔童闹海'
export let year: number = 2025
export let watched: boolean = false

// ② 数组元素类型为 string
export const tags: string[] = ['动画', '神话', '合家欢']

// ③ 联合类型：状态只允许这三种取值
export let status: 'idle' | 'loading' | 'done' = 'idle'
status = 'done'
// @ts-expect-error 联合类型里没有 'finish'，赋值应报错
status = 'finish'

// ④ 函数参数标 number、返回值标 string
export function formatYear(y: number): string {
  return `${y} 年`
}
// @ts-expect-error 参数要求 number，传字符串应报错
formatYear('2025')

// ⑤ 可选参数带默认值：不传 n 时默认取前 3 个
export function topN<T>(list: T[], n: number = 3): T[] {
  return list.slice(0, n)
}
