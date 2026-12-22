import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Raichu LV. 46",
		de: "Raichu",
		it: "Raichu",
		es: "Raichu"
	},

	illustrator: "Suwama Chiaki",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [26],
	
	hp: 90,

	types: [
		"Lightning"
	],

	evolveFrom: {
		en: "Pikachu",
		de: "Pikachu",
		it: "Pikachu",
		es: "Pikachu"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Lightning",
			],
			name: {
				en: "Boosted Voltage",
				de: "Erhöhte Spannung",
				it: "Potenziavoltaggio",
				es: "Voltaje aumentado"
			},
			effect: {
				en: "If Raichu has a Pokémon Tool card attached to it, this attack does 20 damage to each of your opponent's Benched Pokémon that isn't an Evolved Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)",
				de: "Wenn an Raichu mindestens 1 Pokémon-Ausrüstung angelegt ist, fügt dieser Angriff jedem Pokémon auf der Bank deines Gegners, das kein entwickeltes Pokémon ist, 20 Schadenspunkte zu. (Wende Schwäche und Resistenz bei Pokémon auf der Bank nicht an.)"
			},
			damage: 20,

		},
		{
			cost: [
				"Lightning",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Thunder Blast",
				de: "Donnerkeil",
				it: "Tuonobomba",
				es: "Estallido trueno"
			},
			effect: {
				en: "Discard a Lightning Energy card attached to Raichu.",
				de: "Entferne 1 {L}-Energiekarte, die an Raichu angelegt ist, und lege sie auf deinen Ablagestapel."
			},
			damage: 70,

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "+20"
		},
	],

	resistances: [
		{
			type: "Metal",
			value: "-20"
		},
	],

	retreat: 1,

	description: {
		en: "Its tail discharges electricity into the ground, protecting it from getting shocked.",
		de: "Es entlädt Elektrizität in den Boden, um sich auf diese Weise vor elektrischen Schlägen zu schüzten."
	},

	thirdParty: {
		cardmarket: 278899,
		tcgplayer: 88516
	},

	variants: [		{
			type: "normal",
			thirdParty: {
				tcgplayer: 88516,
				cardmarket: 278899,
				cardtrader: 125738
			}
		},
		{
			type: "reverse",
			thirdParty: {
				tcgplayer: 88516,
				cardmarket: 278899,
				cardtrader: 125738
			}
		},
		{
			type: "normal",
			stamp: ["pre-release"],
			thirdParty: {
				tcgplayer: 221178
			}
		},
		{
			type: "normal",
			stamp: ["pre-release","staff"],
			thirdParty: {
				tcgplayer: 221179
			}
		}
	]
}

export default card
