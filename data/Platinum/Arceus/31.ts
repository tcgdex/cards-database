import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Sceptile LV. 59",
		de: "Gewaldro",
		it: "Sceptile",
		es: "Sceptile"
	},

	illustrator: "Kouki Saitou",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [254],
	
	hp: 130,

	types: [
		"Grass"
	],

	evolveFrom: {
		en: "Grovyle",
		de: "Reptain",
		it: "Grovyle",
		es: "Grovyle"
	},

	stage: "Stage2",

	attacks: [
		{
			cost: [
				"Grass",
			],
			name: {
				en: "Leaf Supply",
				de: "Blättervorrat",
				it: "Fogliascorta",
				es: "Aprovisionamiento hoja"
			},
			effect: {
				en: "You may attach a basic Energy card from your hand to 1 of your Pokémon.",
				de: "Du kannst 1 Basis-Energiekarte von deiner Hand an 1 deiner Pokémon anlegen."
			},
			damage: 30,

		},
		{
			cost: [
				"Grass",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Dual Cut",
				de: "Doppel-Zerschneider",
				it: "Doppiotaglio",
				es: "Corte dual"
			},
			effect: {
				en: "Flip 2 coins. This attack does 70 damage times the number of heads.",
				de: "Wirf 2 Münzen. Dieser Angriff fügt 70 Schadenspunkte mal der Anzahl „Kopf“ zu."
			},
			damage: "70×",

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "+30"
		},
	],

	resistances: [
		{
			type: "Water",
			value: "-20"
		},
	],

	retreat: 1,

	description: {
		en: "The leaves that grow on its arms can slice down thick trees. It is without peer in jungle combat.",
		de: "Die Blätter an seinen Armen können dicke Bäume fällen. Im Dschungelkampf gibt es kein stärkeres PKMN."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 88952,
				cardmarket: 278903,
				cardtrader: 125746
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278903,
				tcgplayer: 88952,
				cardtrader: 125746
			}
		},
	],

}

export default card
