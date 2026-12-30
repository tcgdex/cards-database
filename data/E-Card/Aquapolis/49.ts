import { Card } from '../../../interfaces'
import Set from '../Aquapolis'

const card: Card = {
	name: {
		en: "Gloom",
		fr: "Ortide",
		de: "Duflor"
	},

	illustrator: "Kyoko Umemoto",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [44],

	hp: 70,

	types: [
		"Grass"
	],

	evolveFrom: {
		en: "Oddish",
		fr: "Mystherbe",
		de: "Myrapla"
	},

	stage: "Stage1",

	abilities: [
		{
			type: "Poke-BODY",
			name: {
				en: "Enervating Pollen",
				fr: "Pollen irritant",
				de: "Schwächender Pollen"
			},
			effect: {
				en: "As long as Gloom is in play, Resistance on each player's Active Pokémon only reduces damage by 10.",
				fr: "Tant que Ortide est en jeu, la Résistance du Pokémon Actif de chaque joueur ne réduit les dégâts que de 10.",
				de: "Solange Duflor im Spiel ist, reduziert die Resistenz der Aktiven Pokémon beider Spieler Schaden nur um 10."
			}
		},
	],

	attacks: [
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Sleep Sap",
				fr: "Sève dodo",
				de: "Schlafsaft"
			},
			effect: {
				en: "Both the Defending Pokémon and Gloom are now Asleep (after doing damage).",
				fr: "Le Pokémon Défenseur et Ortide sont maintenant Endormis (après avoir infligé les dégâts).",
				de: "Sowohl das Verteidigende Pokémon als auch Duflor schlafen jetzt (nachdem der Schaden zugefügt wurde)."
			},
			damage: 20,

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "x2"
		},
	],
	retreat: 2,


	variants: [
		{
			type: 'normal',
			thirdParty: {
				tcgplayer: 85780,
				cardmarket: 275121,
				cardtrader: 110167
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				tcgplayer: 85780,
				cardmarket: 275121,
				cardtrader: 110167
			}
		},
	]
}

export default card
