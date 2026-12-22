import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Pelipper LV. 50",
		de: "Pelipper",
		it: "Pelipper",
		es: "Pelipper"
	},

	illustrator: "Miki Tanaka",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [279],
	
	hp: 90,

	types: [
		"Water"
	],

	evolveFrom: {
		en: "Wingull",
		de: "Wingull",
		it: "Wingull",
		es: "Wingull"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Water",
				"Colorless",
			],
			name: {
				en: "Water Pulse",
				de: "Aquawelle",
				it: "Idropulsar",
				es: "Hidropulso"
			},
			effect: {
				en: "The Defending Pokémon is now Asleep.",
				de: "Das Verteidigende Pokémon schläft jetzt."
			},
			damage: 30,

		},
		{
			cost: [
				"Water",
				"Water",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Continuous Crush",
				de: "Dauerzermalmer",
				it: "Continuoschianto",
				es: "Opresión continua"
			},
			effect: {
				en: "Flip a coin until you get tails. For each heads, discard an Energy card attached to the Defending Pokémon.",
				de: "Wirf so lange 1 Münze, bis zum ersten Mal das Ergebnis „Zahl“ kommt. Lege pro „Kopf“ eine an das Verteidigende Pokémon angelegte Energiekarte auf den Ablagestapel deines Gegners."
			},
			damage: 70,

		},
	],

	weaknesses: [
		{
			type: "Lightning",
			value: "+20"
		},
	],

	resistances: [
		{
			type: "Fighting",
			value: "-20"
		},
	],

	retreat: 2,

	description: {
		en: "It is a messenger of the skies, carrying small Pokémon and eggs to safety in its bill.",
		de: "Ein Bote der Lüfte. Bringt Eier und kleine Pokémon in seinem Schnabel in Sicherheit."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 87978,
				cardmarket: 278896,
				cardtrader: 125732
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278896,
				tcgplayer: 87978,
				cardtrader: 125732
			}
		},
	],

}

export default card
