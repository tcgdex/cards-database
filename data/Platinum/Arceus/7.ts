import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Probopass LV. 55",
		de: "Voluminas",
		it: "Probopass",
		es: "Probopass"
	},

	illustrator: "Kouki Saitou",
	rarity: "Holo Rare",
	category: "Pokemon",
	set: Set,

	dexId: [476],
	
	hp: 100,

	types: [
		"Metal"
	],

	evolveFrom: {
		en: "Nosepass",
		de: "Nasgnet",
		it: "Nosepass",
		es: "Nosepass"
	},

	stage: "Stage1",

	abilities: [
		{
			type: "Poke-BODY",
			name: {
				en: "Competitiveness",
				de: "Konkurrenzdenken"
			},
			effect: {
				en: "If you don't have a Supporter card in play, each of Probopass's attacks does 30 more damage to the Active Pokémon (before applying Weakness and Resistance).",
				de: "Wenn du keine Unterstützerkarte im Spiel hast, fügen alle Angriffe von Voluminas den Aktiven Pokémon 30 weitere Schadenspunkte zu (bevor Schwäche und Resistenz verrechnet werden)."
			}
		},
	],

	attacks: [
		{
			cost: [
				"Metal",
				"Colorless",
			],
			name: {
				en: "Top Chop",
				de: "Ziehschlag",
				it: "Cimacolpo",
				es: "Corte superior"
			},
			effect: {
				en: "Draw a card.",
				de: "Ziehe 1 Karte."
			},
			damage: 30,

		},
		{
			cost: [
				"Metal",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Tumbling Attack",
				de: "Sturzflug",
				it: "Attacco Capriola",
				es: "Ataque tambaleante"
			},
			effect: {
				en: "Flip a coin. If heads, this attack does 50 damage plus 30 more damage.",
				de: "Wirf 1 Münze. Bei „Kopf“ fügt dieser Angriff 50 Schadenspunkte plus 30 weitere Schadenspunkte zu."
			},
			damage: "50+",

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "+20"
		},
	],

	resistances: [
		{
			type: "Psychic",
			value: "-20"
		},
	],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 88378,
				cardmarket: 278879,
				cardtrader: 125698
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278879,
				tcgplayer: 88378,
				cardtrader: 125698
			}
		},
	],

}

export default card
