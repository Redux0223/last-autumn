const asset = (file) => new URL(`../../../assets/story/bg/${file}`, import.meta.url).href

export const backgroundMap = {
  '序章：猎物们，我来了': asset('苏小姐攻略秦卫士(0).png'),
  '场景 1：初遇 · 冰山一角': asset('苏小姐攻略秦卫士 (1).png'),
  '场景 2：再遇 · 舌战骄阳': asset('苏小姐攻略秦卫士 (2).png'),
  '场景 3：冲突 · 满城风雨': asset('苏小姐攻略秦卫士 (3).png'),
  '场景 4：危机 · 宫廷惊变': asset('苏小姐攻略秦卫士 (4).png'),
  '场景 5：对峙 · 太医院风云': asset('苏小姐攻略秦卫士 (5).png'),
  '场景 6：秘辛 · 南疆的线索': asset('苏小姐攻略秦卫士 (6).png'),
  '场景 7：反击 · 财富的游戏': asset('苏小姐攻略秦卫士 (7).png'),
  '场景 8：暗涌 · 瘟疫的阴影': asset('苏小姐攻略秦卫士 (8).png'),
  '场景 9：夜探相府 · 疗伤的暧昧': asset('苏小姐攻略秦卫士 (9).png'),
}

const fallbackBackground = backgroundMap['序章：猎物们，我来了']

export const getBackground = (title) => backgroundMap[title] || fallbackBackground
