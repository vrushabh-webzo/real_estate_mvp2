// Sample listings with indicative INR sale prices and monthly rents.
const L = {
  living: ['1600607687939-ce8a6c25118c', '1600210492486-724fe5c67fb0', '1618221195710-dd6b41faaea6', '1616486338812-3dadae4b4ace', '1554995207-c18c203602cb'],
  kitchen: ['1484154218962-a197022b5858', '1556912173-3bb406ef7e77'],
}
const p = (id, title, area, address, deal, type, price, beds, baths, sqft, year, listed, agent, photo, inside, features, text) => ({
  id, title, area, address, deal, type, price, beds, baths, sqft, year, listed, agent,
  photos: [photo, ...inside], features, text,
})

export const properties = [
  p('terrace-house', 'The Terrace House', 'Hudson Valley', '18 Orchard Bend', 'buy', 'house', 22500000, 4, 3, 3620, 2019, '2026-12-18', 'maya-chen', '1600585154340-be6161a56a0c', [L.living[0], L.kitchen[0], L.living[2]], ['Covered terrace', 'Radiant floors', 'Mature oak garden', 'Two-car garage'], 'A low, dark-timber house wrapped around an old oak. The living room slides open on two sides, so dinner outside takes no planning.'),
  p('white-court', 'White Court', 'The Hamptons', '4 Dune Path', 'buy', 'villa', 55000000, 5, 5, 5480, 2021, '2026-12-20', 'daniel-reyes', '1613490493576-7fde63acd811', [L.living[2], L.kitchen[1], L.living[1]], ['Heated pool', 'Roof deck', 'Guest suite', 'Ten minutes to the beach'], 'Three open floors looking down on a long pool. Morning light reaches every bedroom, and the ground floor shades itself by noon.'),
  p('porch-farmhouse', 'Porch Farmhouse', 'Westchester', '210 Meadow Road', 'buy', 'house', 18500000, 4, 3, 3150, 1998, '2026-12-12', 'elena-brandt', '1570129477492-45c003edd2be', [L.living[3], L.kitchen[1], L.living[4]], ['Wraparound porch', 'Half-acre lawn', 'Finished basement', 'Walk to the station'], 'Gables, shingles and a porch deep enough for a proper table. The kitchen and family room were redone in 2023.'),
  p('cedar-cube', 'Cedar Cube', 'Beacon', '77 Quarry Street', 'buy', 'house', 13500000, 3, 2, 2240, 2020, '2026-12-22', 'maya-chen', '1600566753190-17f0baa2a6c3', [L.living[1], L.kitchen[0], L.living[0]], ['Cedar cladding', 'Home studio', 'Solar roof', 'EV charger'], 'A compact cedar house on a quiet hill street, with a separate studio below the garden level.'),
  p('palm-poolhouse', 'The Pool House', 'The Hamptons', '31 Harbor Lane', 'buy', 'villa', 45000000, 5, 4, 4300, 2012, '2026-11-29', 'daniel-reyes', '1564013799919-ab600027ffc6', [L.living[4], L.kitchen[1], L.living[3]], ['Pool and spa', 'Upper balcony', 'Outdoor kitchen', 'Private drive'], 'Balconies upstairs, a pool below and one long room between them. Set back from the road behind tall planting.'),
  p('brick-panel', 'Garden Row 12', 'Montclair', '12 Garden Row', 'buy', 'townhouse', 11000000, 3, 3, 2080, 2017, '2026-12-09', 'elena-brandt', '1600047509807-ba8f99d2cdde', [L.living[3], L.kitchen[0], L.living[1]], ['Low-care garden', 'Main-floor office', 'Attached garage', 'Walk to the park'], 'An end-of-row townhouse with a wide front and easy upkeep. The third bedroom works well as an office.'),
  p('parquet-flat', 'Parquet Flat', 'Brooklyn', '340 Clinton Avenue, 5B', 'buy', 'apartment', 8500000, 2, 1, 1040, 1931, '2026-12-23', 'sam-okafor', '1493809842364-78817add7ffb', [L.living[4], L.kitchen[0]], ['Original parquet', 'South-facing', 'Low monthly fees', 'Elevator building'], 'A bright prewar two-bedroom with its herringbone floors intact and a living room that gets sun until evening.'),
  p('dusk-gable', 'Lantern Lodge', 'Catskills', '9 Fern Hollow', 'buy', 'house', 12000000, 3, 2, 2310, 2006, '2026-12-02', 'maya-chen', '1568605114967-8130f3a36994', [L.living[2], L.kitchen[1], L.living[3]], ['Stone fireplace', 'Four wooded acres', 'Wood stove', 'Creek frontage'], 'A steep-roofed lodge at the edge of the woods, two and a half hours from the city and very hard to leave.'),
  p('plant-loft', 'Garden Studio Loft', 'Brooklyn', '88 Bond Street, 3', 'rent', 'apartment', 45000, 1, 1, 760, 1924, '2026-12-21', 'sam-okafor', '1502672260266-1c1ef2d93688', [L.kitchen[0], L.living[1]], ['Pets welcome', 'Laundry in building', 'Built-in shelves', 'Available now'], 'One generous room with shelves to the ceiling and a separate bedroom at the back, away from the street.'),
  p('red-chair', 'Carroll Street Two-Bed', 'Brooklyn', '512 Carroll Street, 2', 'rent', 'apartment', 65000, 2, 1, 980, 1910, '2026-12-16', 'sam-okafor', '1522708323590-d24dbb6b0267', [L.living[4], L.kitchen[0]], ['Furnished', 'Tall windows', 'Bike storage', '12-month lease'], 'A furnished second-floor walk-up with tall windows and room for a full dining table.'),
  p('ridge-view', 'Ridge View Residence', 'Manhattan', '200 Riverside Drive, 21C', 'rent', 'apartment', 150000, 3, 2, 1780, 2008, '2026-12-14', 'daniel-reyes', '1560448204-e02f11c3d0e2', [L.kitchen[1], L.living[0]], ['River views', 'Doorman', 'Gym', 'Parking available'], 'A corner three-bedroom with windows on two sides and the river filling most of them.'),
  p('balcony-block', 'Balcony House 4F', 'Queens', '41-10 Crescent Street, 4F', 'rent', 'apartment', 40000, 1, 1, 690, 2018, '2026-12-19', 'elena-brandt', '1460317442991-0ec209397118', [L.living[0], L.kitchen[0]], ['Private balcony', 'In-unit laundry', 'Roof terrace', 'One block to the train.'], 'A newer one-bedroom with a balcony you can actually sit on, one block from the train.'),
]

export const areas = [...new Set(properties.map((x) => x.area))].sort()
export const types = ['house', 'villa', 'townhouse', 'apartment']
export const formatCurrency = (amount) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
}).format(amount)
export const money = (x) => `${formatCurrency(x.price)}${x.deal === 'rent' ? ' / month' : ''}`
export const byId = (id) => properties.find((x) => x.id === id)
