import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Simisage",
		fr: "Feuiloutan",
		es: "Simisage",
		it: "Simisage",
		pt: "Simisage",
		de: "Vegichita"
	},

	illustrator: "match",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [
		512,
	],

	hp: 90,

	types: [
		"Grass",
	],

	evolveFrom: {
		en: "Pansage",
		fr: "Feuillajou",
		de: "Vegimak",
		it: "Pansage",
		es: "Pansage"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Fire's Power",
				fr: "Pouvoir Incendiaire",
				de: "Feuermacht",
				it: "Fuocopotere",
				es: "Poder de Fuego"
			},
			effect: {
				en: "If this Pokémon has any Fire Energy attached to it, the Defending Pokémon is now Burned.",
				fr: "Si de l'Énergie Fire est attachée à ce Pokémon, le Pokémon Défenseur est maintenant Brûlé.",
				de: "Wenn an dieses Pokémon bereits {R}-Energie angelegt ist, ist das Verteidigende Pokémon jetzt verbrannt."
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
				en: "Seed Bomb",
				fr: "Canon Graine",
				de: "Samenbomben",
				it: "Semebomba",
				es: "Bomba Germen"
			},

			damage: 60,

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "×2"
		},
	],

	resistances: [
		{
			type: "Water",
			value: "-20"
		},
	],

	retreat: 2,

	description: {
		en: "Ill tempered, it fights by swinging its barbed tail around wildly. The leaf growing on its head is very bitter.",
		de: "Ein hitziger Geselle, der im Kampf seinen dornigen Schweif umherschwingt. Auf seinem Kopf wachsen bittere Kräuter."
	},

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 279967,
				tcgplayer: 89222,
				cardtrader: 118100
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 279967,
				tcgplayer: 89222,
				cardtrader: 118100
			}
		},
	],
}

export default card
