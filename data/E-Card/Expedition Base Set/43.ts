import { Card } from '../../../interfaces'
import Set from '../Expedition Base Set'

const card: Card = {
	name: {
		en: "Dragonite",
		fr: "Dracolosse",
		de: "Dragoran"
	},

	illustrator: "Kagemaru Himeno",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [149],

	hp: 100,

	types: [
		"Colorless"
	],

	evolveFrom: {
		en: "Dragonair",
		fr: "Draco",
		de: "Dragonir"
	},

	stage: "Stage2",

	abilities: [
		{
			type: "Poke-POWER",
			name: {
				en: "Tailwind",
				fr: "Vent arrière",
				de: "Rückenwind"
			},
			effect: {
				en: "Once during your turn (before your attack), if Dragonite is on your Bench, you may reduce your Active Pokémon's Retreat Cost to 0.",
				fr: "Une seule fois pendant votre tour (avant votre attaque), si Dracolosse est sur votre Banc, vous pouvez réduire le Coût de Retraite de votre Pokémon Actif à 0.",
				de: "Einmal während deines Zuges (vor deinem Angriff) kannst du, falls Dragoran auf deiner Bank ist, die Rückzugskosten deines Aktiven Pokémon auf 0 reduzieren."
			},
		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "x2"
		},
	],
	attacks: [
		{
			cost: [
				"Lightning",
				"Water",
				"Fighting",
			],
			name: {
				en: "Dragon Tail",
				fr: "Queue de dragon",
				de: "Drachenschwanz"
			},
			effect: {
				en: "Flip 2 coins. This attack does 40 damage times the number of heads.",
				fr: "Lancez 2 pièces. Cette attaque fait 40 dégâts multipliés par le nombre de faces.",
				de: "Wirf 2 Münzen. Dieser Angriff fügt 40 Schadenspunkte mal der Anzahl „Kopf“ zu."
			},
			damage: "40×",

		},
	],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 84912,
				cardmarket: 274918,
				cardtrader: 118632
			},
		},
		{
			type: "reverse",
			thirdParty: {
				tcgplayer: 84912,
				cardmarket: 274918,
				cardtrader: 118632
			},
		},
	],
}

export default card
