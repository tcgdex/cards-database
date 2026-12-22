import { Card } from '../../../interfaces'
import Set from '../Aquapolis'

const card: Card = {
	name: {
		en: "Fire Cube 01",
		fr: "Cube de feu 01",
		de: "Feuer-Würfel 01"
	},

	illustrator: '"Big Mama" Tagawa"',
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		en: "Attach this card to 1 of your Fire Pokémon in play. That Pokémon may use this card's attack instead of its own. At the end of your turn, discard Fire Cube 01.",
		fr: "Attachez cette carte à l'un de vos Pokémon {R} en jeu. Ce Pokémon peut utiliser l'attaque de cette carte à la place de la sienne. À la fin de votre tour, défaussez-vous de Cube de feu 01.",
		de: "Lege diese Karte an 1 deiner {R}-Pokémon im Spiel an. Dieses Pokémon kann den Angriff dieser Karte anstatt seiner eigenen verwenden. Lege am Ende deines Zuges Feuer-Würfel 01 auf deinen Ablagestapel."
	},

	attacks: [
		{
			name: {
				en: "Singe",
				de: "Versengung",
				fr: "Roussir"
			},
			effect: {
				en: "The Defending Pokémon is now Burned.",
				de: "Das Verteidigende Pokémon ist jetzt verbrannt.",
				fr: "Le Pokémon Défenseur est maintenant Brûlé."
			},
			cost: [
				"Fire",
			]
		},
	],

	variants: [
		{
			type: 'normal',
			thirdParty: {
				tcgplayer: 85451,
				cardmarket: 275198,
				cardtrader: 110321
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				tcgplayer: 85451,
				cardmarket: 275198,
				cardtrader: 110321
			}
		},
	]
}

export default card
