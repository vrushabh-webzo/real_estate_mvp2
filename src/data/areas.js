// Neighborhood guide. `name` must match the `area` used in properties.js, which is where home counts and prices come from.
// Travel times are approximate: check them before publishing.
const n = (name, photo, travel, near, text) => ({ name, photo, travel, near, text })

export const guide = [
  n('Brooklyn', '1522083165195-3424ed129620', '20 to 40 minutes by subway', 'Prospect Park, corner cafés', 'Brownstone blocks, prewar apartments and a park people plan their weekends around.'),
  n('Manhattan', '1500916434205-0c77489c6cf7', 'You are already there', 'Riverside Park, every subway line', 'For people who would rather walk to dinner than own a car. Space costs more, time costs less.'),
  n('Queens', '1460317442991-0ec209397118', '10 to 35 minutes by subway', 'Waterfront parks, food from everywhere', 'Newer buildings by the river, quieter rows farther out, and usually more room for the money.'),
  n('Westchester', '1572120360610-d971b9d7767c', '30 to 60 minutes by train', 'Village centers, river walks', 'Lawns, sidewalks and a station within reach. A common first stop after an apartment.'),
  n('Montclair', '1592595896551-12b371d546d5', 'About 40 minutes by train', 'Art museum, busy main street', 'Porches and old trees with a town center that stays open past nine.'),
  n('Beacon', '1441974231531-c6227db76b6e', 'About 90 minutes by train', 'Mountain trails, galleries', 'A small river town where you can hike before lunch and see a show after it.'),
  n('Hudson Valley', '1500382017468-9049fed747ef', '1 to 2 hours by train or car', 'Orchards, farm stands', 'Land, long views and houses with some distance between them.'),
  n('Catskills', '1449158743715-0a90ebb6d2d8', 'About 2.5 hours by car', 'Creeks, ski hills', 'Woods, wood stoves and very dark nights. Best if you work from home or come for weekends.'),
  n('The Hamptons', '1505142468610-359e7d316be0', 'About 2.5 hours by train or car', 'Ocean beaches, farm shops', 'Busy in July, calm in October. Many owners now stay all year.'),
]
