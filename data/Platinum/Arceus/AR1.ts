import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Arceus",
		de: "Arceus",
		fr: "Arceus"
	},

	illustrator: "kawayoo",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [493],

	hp: 70,

	types: [
		"Darkness"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Darkness",
				"Colorless",
			],
			name: {
				en: "Prize Count",
				de: "Preiszähler",
				fr: "Compteur de Récompense"
			},
			effect: {
				en: "If you have more Prize cards left than your opponent, this attack does 20 damage plus 60 more damage.",
				de: "Wenn du mehr Preise übrig hast als dein Gegner, fügt dieser Angriff 20 Schadenspunkte plus 60 weitere Schadenspunkte zu.",
				fr: "S'il vous reste plus de cartes Récompense qu'à votre adversaire, cette attaque inflige 20 dégâts plus 60 dégâts supplémentaires."
			},
			damage: "20+",

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "×2"
		},
	],

	resistances: [
		{
			type: "Psychic",
			value: "-20"
		},
	],

	retreat: 1,

	description: {
		en: "It is told in mythology that this Pokémon was born before the universe even existed.",
		de: "Die Mythologie erzählt, dass dieses PKMN geboren wurde, bevor das Universum überhaupt existierte."
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 278865,
				tcgplayer: 83592,
				cardtrader: 125881
			}
		}
	]
}

export default card
