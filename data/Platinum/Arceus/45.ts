import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Pelipper LV. 49",
		de: "Pelipper",
		it: "Pelipper",
		es: "Pelipper"
	},

	illustrator: "Naoyo Kimura",
	rarity: "Uncommon",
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
				"Colorless",
			],
			name: {
				en: "Water Ball",
				de: "Wasserball",
				it: "Idrosfera",
				es: "Bola de Agua"
			},
			effect: {
				en: "Does 20 damage plus 10 more damage for each Water Energy attached to Pelipper.",
				de: "Dieser Angriff fügt 20 Schadenspunkte plus 10 weitere Schadenspunkte für jede an Pelipper angelegte {W}-Energie zu."
			},
			damage: "20+",

		},
		{
			cost: [
				"Water",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Wing Attack",
				de: "Flügelschlag",
				it: "Attacco d’Ala",
				es: "Ataque ala"
			},

			damage: 60,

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
				tcgplayer: 87979,
				cardmarket: 278917,
				cardtrader: 125774
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278917,
				tcgplayer: 87979,
				cardtrader: 125774
			}
		},
	],

}

export default card
