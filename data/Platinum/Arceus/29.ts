import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Raticate LV. 31",
		de: "Rattikarl",
		it: "Raticate",
		es: "Raticate"
	},

	illustrator: "Masakazu Fukuda",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [20],
	
	hp: 70,

	types: [
		"Colorless"
	],

	evolveFrom: {
		en: "Rattata",
		de: "Rattfratz",
		it: "Rattata",
		es: "Rattata"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Recruit",
				de: "Rekrutieren",
				it: "Recluta",
				es: "Reclutar"
			},
			effect: {
				en: "Look at your opponent's hand, choose a Supporter card you find there, and discard it. Then, use the effect of that card as the effect of this attack.",
				de: "Schau dir die Handkarten deines Gegners an, wähle 1 Unterstützerkarte, die du dort gefunden hast, und lege sie auf den Ablagestapel deines Gegners. Danach nutze den Effekt der gewählten Karte als Effekt dieses Angriffs."
			},

		},
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Extend Fang",
				de: "Fänge ausfahren",
				it: "Allungazanna",
				es: "Extender colmillo"
			},
			effect: {
				en: "If Raticate has a Pokémon Tool card attached to it, this attack does 20 damage plus 40 more damage.",
				de: "Wenn an Rattikarl eine Pokémon-Ausrüstung angelegt ist, fügt dieser Angriff 20 Schadenspunkte plus 40 weitere Schadenspunkte zu."
			},
			damage: "20+",

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "+20"
		},
	],

	description: {
		en: "It whittles its constantly growing fangs by gnawing on hard things. It can chew apart cinder walls.",
		de: "Es wetzt seine ständig wachsenden Zähne an harten Dingen. Es kann Wände aus Beton zernagen."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 88605,
				cardmarket: 278901,
				cardtrader: 125742
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278901,
				tcgplayer: 88605,
				cardtrader: 125742
			}
		},
	],

	retreat: 0
}

export default card
