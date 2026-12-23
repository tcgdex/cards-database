import { Card } from '../../../interfaces'
import Set from '../Expedition Base Set'

const card: Card = {
	name: {
		en: "Ninetales",
		fr: "Feunard",
		de: "Vulnona"
	},

	illustrator: "Atsuko Nishida",
	rarity: "Holo Rare",
	category: "Pokemon",
	set: Set,

	dexId: [38],

	hp: 80,

	types: [
		"Fire"
	],

	evolveFrom: {
		en: "Vulpix",
		fr: "Goupix",
		de: "Vulpix"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Fire",
				"Colorless",
			],
			name: {
				en: "Mislead",
				fr: "Tromperie",
				de: "Irreführen"
			},
			effect: {
				en: "Flip 2 coins. If either of them is heads, the Defending Pokémon is now Confused.",
				fr: "Lancez 2 pièces. Si vous obtenez au moins une face, le Pokémon Défenseur est maintenant Confus.",
				de: "Wirf 2 Münzen. Falls mindestens eine von ihnen „Kopf“ zeigt, ist das Verteidigende Pokémon jetzt verwirrt."
			},

		},
		{
			cost: [
				"Colorless",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Ethereal Flame",
				fr: "Flamme éthérée",
				de: "Ätherflamme"
			},
			effect: {
				en: "Discard all Fire Energy cards attached to Ninetales. This attack does 30 damage plus 20 more damage for each card discarded this way.",
				fr: "Défaussez-vous de toutes les cartes Énergie {R} attachées à Feunard. Cette carte inflige 30 dégâts plus 20 dégâts supplémentaires pour chaque carte défaussée de cette manière.",
				de: "Lege alle an Vulnona angelegten {R}-Energiekarten auf deinen Ablagestapel. Dieser Angriff fügt 30 Schadenspunkte plus 20 weitere Schadenspunkte für jede auf diese Weise abgeworfene Karte zu."
			},
			damage: "30+",

		},
	],

	weaknesses: [
		{
			type: "Water",
			value: "x2"
		},
	],
	retreat: 1,


	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 87765,
				cardmarket: 274896,
				cardtrader: 118588
			},
		},
		{
			type: "reverse",
			thirdParty: {
				tcgplayer: 87765,
				cardmarket: 274896,
				cardtrader: 118588
			},
		},
	],
}

export default card
