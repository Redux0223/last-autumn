import { defineStore } from 'pinia'

export const EP_COST_PER_PRISM = 10
const HISTORY_LIMIT = 40

export const useProgressionStore = defineStore('ultimate-progression', {
  state: () => ({
    explorationPoints: 24,
    history: []
  }),
  getters: {
    totalEp: (state) => state.explorationPoints
  },
  actions: {
    addExplorationPoints(amount, source = 'explorer') {
      const gain = Math.max(0, Number(amount) || 0)
      if (gain <= 0) return
      this.explorationPoints += gain
      this.pushHistory({ type: 'gain', amount: gain, source })
    },
    spendExplorationPoints(amount, source = 'spend') {
      const cost = Math.max(0, Number(amount) || 0)
      if (cost <= 0 || this.explorationPoints < cost) {
        return false
      }
      this.explorationPoints -= cost
      this.pushHistory({ type: 'spend', amount: cost, source })
      return true
    },
    redeemPrismsWithEp(count = 1, epPerPrism = EP_COST_PER_PRISM) {
      const craftCount = Math.max(1, Number(count) || 1)
      const totalCost = craftCount * epPerPrism
      if (!this.spendExplorationPoints(totalCost, 'prism')) {
        return false
      }
      return craftCount
    },
    pushHistory(entry) {
      this.history.unshift({
        ...entry,
        timestamp: Date.now()
      })
      if (this.history.length > HISTORY_LIMIT) {
        this.history = this.history.slice(0, HISTORY_LIMIT)
      }
    }
  }
})
