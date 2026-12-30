import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Sawk",
		fr: "Karaclée",
		es: "Sawk",
		it: "Sawk",
		pt: "Sawk",
		de: "Karadonis"
	},

	illustrator: "Kouki Saitou",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [
		539,
	],

	hp: 90,

	types: [
		"Fighting",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Fighting",
				"Colorless",
			],
			name: {
				en: "Five Fierce Chops",
				fr: "Volée de Coups",
				de: "Fünferhacker",
				it: "Cinquina",
				es: "Cinco Golpes Intensos"
			},
			effect: {
				en: "Flip 5 coins. This attack does 20 damage times the number of heads. This Pokémon can't attack during your next turn.",
				fr: "Lancez 5 pièces. Cette attaque inflige 20 dégâts multipliés par le nombre de côtés face. Ce Pokémon ne peut pas attaquer pendant votre prochain tour.",
				de: "Wirf 5 Münzen. Dieser Angriff fügt 20 Schadenspunkte mal der Anzahl „Kopf“ zu. Dieses Pokémon kann während deines nächsten Zuges nicht angreifen."
			},
			damage: "20×",

		},
	],

	weaknesses: [
		{
			type: "Psychic",
			value: "×2"
		},
	],

	retreat: 1,

	description: {
		en: "Tying their belts gets them pumped and makes their punches more destructive. Disturbing their training angers them.",
		de: "Zieht es den Gürtel fest, werden seine Hiebe stärker. Kann es gar nicht leiden, wenn man es beim Training stört."
	},

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 280024,
				tcgplayer: 88938,
				cardtrader: 118216
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 280024,
				tcgplayer: 88938,
				cardtrader: 118216
			}
		},
	],
}

export default card
