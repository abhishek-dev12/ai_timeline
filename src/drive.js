// Rail coordinates are measured in metres along the forward axis of the road.
export const span = 36
export const stopDistance = (i) => i * span + 3.35 * Math.sin(i * 2.32)
const cap = (value, min, max) => Math.max(min, Math.min(max, value))
export class Drive {
  constructor(last, start = 0) {
    this.last = last
    this.keys = new Set()
    this.jump(start)
  }
  jump(i) {
    this.stop()
    this.current = cap(Math.round(i), 0, this.last)
    this.distance = stopDistance(this.current)
    this.direction = this.current === this.last ? -1 : 1
    this.atGate = true
  }
  stop() {
    this.keys.clear()
    this.speed = 0
    this.pending = 0
    this.pace = 0
  }
  get position() {
    let i = cap(Math.floor(this.distance / span), 0, this.last - 1)
    if (i > 0 && this.distance < stopDistance(i)) i--
    if (i < this.last - 1 && this.distance > stopDistance(i + 1)) i++
    return i + (this.distance - stopDistance(i)) / (stopDistance(i + 1) - stopDistance(i))
  }
  get target() {
    const pos = this.position
    if (this.atGate && this.current === this.last) return this.last
    return cap(this.direction > 0 ? Math.floor(pos) + 1 : Math.ceil(pos) - 1, 0, this.last)
  }
  push(meters) {
    if (Math.sign(meters) !== Math.sign(this.pending)) this.pending = 0
    this.pending = cap(this.pending + meters, -5, 5)
  }
  get input() {
    const forward = this.keys.has('w') || this.keys.has('ArrowUp')
    const back = this.keys.has('s') || this.keys.has('ArrowDown')
    return Number(forward) - Number(back)
  }
  tick(seconds) {
    const dt = cap(seconds, 0, 0.08)
    if (!this.input || Math.sign(this.speed) !== this.input) this.speed = 0
    if (this.input) this.speed = this.input * Math.min(11.6, Math.abs(this.speed) + dt * 24)
    // Only smooth the measured wheel delta. Never seek to a target milestone.
    const scroll =
      Math.abs(this.pending) < 0.012 ? this.pending : this.pending * (1 - Math.exp(-dt * 36))
    this.pending -= scroll
    const before = this.distance
    this.distance = cap(before + this.speed * dt + scroll, 0, stopDistance(this.last))
    const moved = this.distance - before
    this.pace = dt ? Math.min(19, Math.abs(moved) / dt) : 0
    if (!moved) return false
    this.direction = Math.sign(moved)
    const nearest = Math.round(this.position)
    const mark = stopDistance(nearest)
    // Crossing the stripe counts even if a trackpad or a slow frame skips over it.
    const crossed = (before - mark) * (this.distance - mark) <= 0 && before !== mark
    const entered = Math.abs(this.distance - mark) < 0.48
    const arrived = (crossed || entered) && (nearest !== this.current || !this.atGate)
    if (arrived) this.current = nearest
    this.atGate =
      arrived || (nearest === this.current && this.atGate && Math.abs(this.distance - mark) < 1.6)
    return arrived
  }
}
