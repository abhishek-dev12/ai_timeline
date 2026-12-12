// Legacy period lookup for older data consumers. The ride only uses yearFor.
const periods = [
  [-750, 'Oars and sails'],
  [-500, 'Classical harbors'],
  [1200, 'Water mills'],
  [1600, 'Windmills and trade'],
  [1830, 'Steam railways'],
  [1910, 'Factory skylines'],
  [1930, 'Art Deco towers'],
  [1945, 'Radio towers'],
  [1965, 'Automated assembly'],
  [1980, 'Robotic production'],
  [1995, 'Connected cities'],
  [2005, 'Wind power'],
  [2012, 'Solar arrays'],
  [2020, 'Drone inspection'],
]
export function yearFor(date) {
  const first = Number(date.match(/\d+/)[0])
  return date.includes('BCE') ? -(date.includes('century') ? first * 100 : first) : first
}
export function periodFor(date) {
  const year = yearFor(date)
  return periods.findLast(([start]) => year >= start)
}
