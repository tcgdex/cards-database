import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Wormadam Plant Cloak LV. 46",
		de: "Burmadame Pflanzenumhang",
		it: "Wormadam Manto Pianta",
		es: "Wormadam Tronco Planta"
	},

	illustrator: "Kouki Saitou",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [413],
	
	hp: 80,

	types: [
		"Grass"
	],

	evolveFrom: {
		en: "Burmy Plant Cloak",
		de: "Burmy Pflanzenumhang",
		it: "Burmy Manto Pianta",
		es: "Burmy Tronco Planta"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Grass",
			],
			name: {
				en: "Magical Needle",
				de: "Zaubernadel",
				it: "Agomagico",
				es: "Aguja mágica"
			},
			effect: {
				en: "Remove 2 damage counters from 1 of your Benched Pokémon.",
				de: "Entferne 2 Schadensmarken von 1 Pokémon auf deiner Bank."
			},
			damage: 20,

		},
		{
			cost: [
				"Grass",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Cloak Scale",
				de: "Umhang-Schuppe",
				it: "Manto Scaglia",
				es: "Escama de tronco"
			},
			effect: {
				en: "If you have Wormadam Sandy Cloak in play, the Defending Pokémon is now Burned, Confused, and Poisoned.",
				de: "Wenn du Burmadame Sandumhang im Spiel hast, ist das Verteidigende Pokémon jetzt verbrannt, verwirrt und vergiftet."
			},
			damage: 50,

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "+20"
		},
	],

	retreat: 1,

	description: {
		en: "When evolving, its body takes in surrounding materials. As a result, there are many body variations.",
		de: "Es nimmt während der Entwicklung Dinge aus der Umgebung auf, daher gibt es viele Variationen von ihm."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 90641,
				cardmarket: 278921,
				cardtrader: 125782
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278921,
				tcgplayer: 90641,
				cardtrader: 125782
			}
		},
	],

}

export default card
