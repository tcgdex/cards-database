import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Omastar LV. 55",
		de: "Amoroso",
		it: "Omastar",
		es: "Omastar"
	},

	illustrator: "Hajime Kusajima",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,
	cameoDexIds: [141],

	dexId: [139],
	
	hp: 120,

	types: [
		"Water"
	],

	evolveFrom: {
		en: "Omanyte",
		de: "Amonitas",
		it: "Omanyte",
		es: "Omanyte"
	},

	stage: "Stage2",

	attacks: [
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Time Spiral",
				de: "Zeitspirale",
				it: "Spirale Temporale",
				es: "Espiral temporal"
			},
			effect: {
				en: "Choose 1 of your opponent's Evolved Pokémon. Remove the highest Stage Evolution card from that Pokémon and have your opponent shuffle that card into his or her deck.",
				de: "Wähle 1 entwickeltes Pokémon deines Gegners. Entferne die höchste Evolutionskarte vom gewählten Pokémon, dein Gegner mischt diese Karte in sein Deck zurück."
			},

		},
		{
			cost: [
				"Water",
				"Colorless",
			],
			name: {
				en: "Primal Tentacles",
				de: "Urzeitliche Tentakel",
				it: "Primotentacoli",
				es: "Tentáculos primigenios"
			},
			effect: {
				en: "Does 30 damage plus 10 more damage for each Helix Fossil, Dome Fossil, and Old Amber in your discard pile.",
				de: "Dieser Angriff fügt 30 Schadenspunkte plus 10 weitere Schadenspunkte für jede Helixfossil-, Domfossil- und Altbernstein-Karte in deinem Ablagestapel zu."
			},
			damage: "30+",

		},
	],

	weaknesses: [
		{
			type: "Grass",
			value: "+30"
		},
	],

	retreat: 1,

	description: {
		en: "It is thought that this Pokémon became extinct because its spiral shell grew too large.",
		de: "Man geht davon aus, dass das PKMN ausgestorben ist, weil seine spiralförmige Schale zu groß wurde."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 87871,
				cardmarket: 278895,
				cardtrader: 125730
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278895,
				tcgplayer: 87871,
				cardtrader: 125730
			}
		},
	],

}

export default card
