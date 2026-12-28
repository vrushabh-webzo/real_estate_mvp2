// Sample agents. Replace names, photos and contact details with your own team.
const a = (id, name, role, area, photo, phone, languages, bio) => ({ id, name, role, area, photo, phone, languages, bio, email: `${id.split('-')[0]}@example.com` })

export const agents = [
  a('maya-chen', 'Maya Chen', 'Hudson Valley and Catskills', 'Upstate', '1580489944761-15a19d654956', '(212) 555-0141', 'English, Mandarin', 'Maya trained as an architect and still reads a house from its structure outward. She works with people leaving the city and will tell you which roofs need replacing.'),
  a('daniel-reyes', 'Daniel Reyes', 'Manhattan and the Hamptons', 'City', '1507003211169-0a1dd7228f2d', '(212) 555-0127', 'English, Spanish', 'Daniel handles larger sales and the negotiations that come with them. Clients like that his updates arrive before they ask.'),
  a('elena-brandt', 'Elena Brandt', 'Westchester, Queens and Montclair', 'Suburbs', '1573496359142-b8d87734a5a2', '(212) 555-0163', 'English, German', 'Elena helps families trade an apartment for a yard. She keeps notes on commutes, schools and which streets flood.'),
  a('sam-okafor', 'Sam Okafor', 'Brooklyn', 'City', '1500648767791-00dcc994a43e', '(212) 555-0188', 'English, French', 'Sam has rented and sold in the same four Brooklyn neighborhoods for years, and knows most of the supers by name.'),
]
export const agentById = (id) => agents.find((x) => x.id === id)
