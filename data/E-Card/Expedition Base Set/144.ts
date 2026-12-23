import { Card } from '../../../interfaces'
import Set from '../Expedition Base Set'

const card: Card = {
	name: {
		en: "Multi Technical Machine 01",
		fr: "Machine multi-technique 01",
		de: "Vielzweckmaschine 01"
	},

	illustrator: '"Big Mama" Tagawa',
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		en: "Attach this card to 1 of your Pokémon in play. That Pokémon may use this card's attack instead of its own. At the end of your turn, discard Multi Technical Machine 01.",
		fr: "Attachez cette carte à l'un de vos Pokémon en jeu. Ce Pokémon peut utiliser l'attaque de cette carte à la place de la sienne. À la fin de votre tour, défaussez-vous de Machine multi-technique 01.",
		de: "Lege diese Karte an 1 deiner Pokémon im Spiel an. Diese Pokémon kann den Angriff dieser Karte anstatt seiner eigenen verwenden. Lege am Ende deines Zuges Vielzweckmaschine 01 auf deinen Ablagestapel."
	},

	attacks: [
		{
			name: {
				en: "Paralyzing Gaze",
				de: "Lähmender Blick",
				fr: "Regard paralysant",
			},
			effect: {
				en: "The Defending Pokémon is now Paralyzed.",
				de: "Das Verteidigende Pokémon ist jetzt gelähmt.",
				fr: "Le Pokémon Défenseur est maintenant Paralysé.",
			},
			cost: [
				"Colorless",
			],
		},
	],

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 87635,
				cardmarket: 275019,
				cardtrader: 118834
			},
		},
		{
			type: "reverse",
			thirdParty: {
				tcgplayer: 87635,
				cardmarket: 275019,
				cardtrader: 118834
			},
		},
	],
}

export default card
