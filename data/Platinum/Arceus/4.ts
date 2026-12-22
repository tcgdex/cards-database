import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Kabutops LV. 59",
		de: "Kabutops",
		it: "Kabutops",
		es: "Kabutops"
	},

	illustrator: "Hajime Kusajima",
	rarity: "Holo Rare",
	category: "Pokemon",
	set: Set,
	cameoDexIds: [139],

	dexId: [141],
	
	hp: 130,

	types: [
		"Fighting"
	],

	evolveFrom: {
		en: "Kabuto",
		de: "Kabuto",
		it: "Kabuto",
		es: "Kabuto"
	},

	stage: "Stage2",

	attacks: [
		{
			cost: [
				"Fighting",
			],
			name: {
				en: "Primal Scythe",
				de: "Urzeitsense",
				it: "Primafalce",
				es: "Guadaña primigenia"
			},
			effect: {
				en: "You may discard Helix Fossil, Dome Fossil, or Old Amber from your hand. If you do, this attack does 20 damage plus 50 more damage.",
				de: "Du kannst 1 Helixfossil-, Domfossil- oder Altbernstein-Karte von deiner Hand auf deinen Ablagestapel legen. Wenn du das machst, fügt dieser Angriff 20 Schadenspunkte plus 50 weitere Schadenspunkte zu."
			},
			damage: "20+",

		},
		{
			cost: [
				"Fighting",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Rock Slide",
				de: "Steinhagel",
				it: "Frana",
				es: "Avalancha"
			},
			effect: {
				en: "Does 10 damage to 2 of your opponent's Benched Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)",
				de: "Dieser Angriff fügt 2 Pokémon auf der Bank deines Gegners 10 Schadenspunkte zu. (Wende Schwäche und Resistenz bei Pokémon auf der Bank nicht an.)"
			},
			damage: 60,

		},
	],

	weaknesses: [
		{
			type: "Grass",
			value: "+30"
		},
	],

	retreat: 2,

	description: {
		en: "It is thought that this Pokémon came onto land because its prey adapted to life on land.",
		de: "Man geht davon aus, dass dieses PKMN an Land kam, weil seine Beute ebenfalls irgendwann an Land kam."
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 86400,
				cardmarket: 278876,
				cardtrader: 125692
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278876,
				tcgplayer: 86400,
				cardtrader: 125692
			}
		},
	],

}

export default card
