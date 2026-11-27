// 求冪集（所有子集）：課程提供的工具函式，Claude 憑記憶寫，拿到老師原檔後以原檔為準
// 例如 ['黑色', 'M'] → [[], ['黑色'], ['M'], ['黑色', 'M']]
export default function bwPowerSet(originalSet) {
  const subSets = []
  // n 個元素有 2^n 種組合：每個元素都可以選「要」或「不要」
  const numberOfCombinations = 2 ** originalSet.length

  for (let combinationIndex = 0; combinationIndex < numberOfCombinations; combinationIndex += 1) {
    const subSet = []
    for (let setElementIndex = 0; setElementIndex < originalSet.length; setElementIndex += 1) {
      // 用二進位的第幾位是不是 1，決定要不要放這個元素
      if (combinationIndex & (1 << setElementIndex)) {
        subSet.push(originalSet[setElementIndex])
      }
    }
    subSets.push(subSet)
  }

  return subSets
}
