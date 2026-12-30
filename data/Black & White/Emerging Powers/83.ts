import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Audino",
		fr: "Nanméouïe",
		es: "Audino",
		it: "Audino",
		pt: "Audino",
		de: "Ohrdoch"
	},

	illustrator: "Kagemaru Himeno",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [
		531,
	],

	hp: 90,

	types: [
		"Colorless",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Powerful Slap",
				fr: "Grosse Baffe",
				de: "Kraftklatscher",
				it: "Schiaffettone",
				es: "Tremendo Bofetón"
			},
			effect: {
				en: "Flip a coin for each Energy attached to this Pokémon. This attack does 40 damage times the number of heads.",
				fr: "Lancez une pièce pour chaque Énergie attachée à ce Pokémon. Cette attaque inflige 40 dégâts multipliés par le nombre de côtés face.",
				de: "Wirf für jede an dieses Pokémon angelegte Energie 1 Münze. Dieser Angriff fügt 40 Schadenspunkte mal der Anzahl „Kopf“ zu."
			},
			damage: "40×",

		},
		{
			cost: [
				"Colorless",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Heal Pulse",
				fr: "Vibra Soin",
				de: "Heilwoge",
				it: "Ondasana",
				es: "Pulso Cura"
			},
			effect: {
				en: "Heal 50 damage from 1 of your Pokémon.",
				fr: "Soignez 50 dégâts à 1 de vos Pokémon.",
				de: "Heile 50 Schadenspunkte bei 1 deiner Pokémon."
			},

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "×2"
		},
	],

	retreat: 2,

	description: {
		en: "Its auditory sense is astounding. It has a radar-like ability to understand its surrounding through slight sounds.",
		de: "Hat ein außerordentlich feines Gehör. Es tastet seine Umgebung auf jedes noch so leise Geräusch ab wie ein Radar."
	},

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 280048,
				tcgplayer: 83661,
				cardtrader: 118266
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 280048,
				tcgplayer: 83661,
				cardtrader: 118266
			}
		},
	],
}

export default card
