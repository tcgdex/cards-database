import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Charmander LV. 13",
		de: "Glumanda",
		it: "Charmander",
		es: "Charmander"
	},

	illustrator: "Suwama Chiaki",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [4],
	
	hp: 60,

	types: [
		"Fire"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Call for Friends",
				de: "Freundesruf",
				it: "Cerca Amici",
				es: "Llamar a los amigos"
			},
			effect: {
				en: "Search your deck for a Fire Basic Pokémon, show it to your opponent, and put it into your hand. Shuffle your deck afterward.",
				de: "Durchsuche dein Deck nach 1 {R}-Basis-Pokémon-Karte, zeige sie deinem Gegner und nimm sie auf die Hand. Mische dein Deck danach."
			},

		},
		{
			cost: [
				"Fire",
				"Colorless",
			],
			name: {
				en: "Steady Firebreathing",
				de: "Stetiger Feuerhauch",
				it: "Soffiofuoco Mirato",
				es: "Lanzallamas continuo"
			},

			damage: 20,

		},
	],

	weaknesses: [
		{
			type: "Water",
			value: "+10"
		},
	],

	retreat: 1,

	description: {
		en: "The fire on the tip of its tail is a measure of its life. If healthy, its tail burns intensely.",
		de: "Lodert die Flamme auf seinem Schweifspitz hell, ist GLUMANDA gesund."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 84217,
				cardmarket: 278931,
				cardtrader: 125802
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278931,
				tcgplayer: 84217,
				cardtrader: 125802
			}
		},
	],

}

export default card
