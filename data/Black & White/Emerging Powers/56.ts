import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Excadrill",
		fr: "Minotaupe",
		es: "Excadrill",
		it: "Excadrill",
		pt: "Excadrill",
		de: "Stalobor"
	},

	illustrator: "5ban Graphics",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [
		530,
	],

	hp: 110,

	types: [
		"Fighting",
	],

	evolveFrom: {
		en: "Drilbur",
		fr: "Rototaupe",
		de: "Rotomurf",
		it: "Drilbur",
		es: "Drilbur"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Metal Claw",
				fr: "Griffe Acier",
				de: "Metallklaue",
				it: "Ferrartigli",
				es: "Garra Metal"
			},

			damage: 30,

		},
		{
			cost: [
				"Fighting",
				"Fighting",
				"Fighting",
			],
			name: {
				en: "Drill Run",
				fr: "Tunnelier",
				de: "Schlagbohrer",
				it: "Giravvita",
				es: "Taladradora"
			},
			effect: {
				en: "Discard an Energy attached to the Defending Pokémon.",
				fr: "Défaussez une Énergie attachée au Pokémon Défenseur.",
				de: "Lege 1 an das Verteidigende Pokémon angelegte Energie auf den Ablagestapel deines Gegners."
			},
			damage: 80,

		},
	],

	weaknesses: [
		{
			type: "Water",
			value: "×2"
		},
	],

	resistances: [
		{
			type: "Lightning",
			value: "-20"
		},
	],

	retreat: 2,

	description: {
		en: "It can help in tunnel construction. Its drill has evolved into steel strong enough to bore through iron plates.",
		de: "Seine zu Stahl weiterentwickelten Bohrer kriegen selbst Eisenplatten klein. Im Tunnelbau ist es ein absolutes Ass."
	},

	variants: [
		{
			type: 'holo',
			thirdParty: {
				cardmarket: 280021,
				tcgplayer: 85336,
				cardtrader: 118210
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 280021,
				tcgplayer: 85336,
				cardtrader: 118210
			}
		},
	],
}

export default card
