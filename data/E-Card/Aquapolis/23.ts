import { Card } from '../../../interfaces'
import Set from '../Aquapolis'

const card: Card = {
	name: {
		en: "Muk",
		fr: "Grotadmorv",
		de: "Sleimok"
	},

	illustrator: "Hajime Kusajima",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [89],

	hp: 70,

	types: [
		"Grass"
	],

	evolveFrom: {
		en: "Grimer",
		fr: "Tadmorv",
		de: "Sleima"
	},

	stage: "Stage1",

	abilities: [
		{
			type: "Poke-BODY",
			name: {
				en: "Heavyweight",
				fr: "Poids-lourd",
				de: "Schwergewicht"
			},
			effect: {
				en: "As long as there is a Grass Energy attached to Muk, you must pay an additional ColorlessColorless to retreat it.",
				fr: "Tant qu'il y a une Énergie {G} attachée à Grotadmorv, vous devez payer {C}{C} supplémentaire pour le faire battre en retraite.",
				de: "Solange mindestens eine {G}-Energie an Sleimok angelegt ist, musst du zusätzlich {C}{C} bezahlen, um es zurückzuziehen."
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
				en: "Burning Sludge",
				fr: "Gadoue brûlante",
				de: "Brennender Schlamm"
			},

			effect: {
				en: "Flip a number of coins equal to the amount of Grass Energy attached to Muk. If any of them are heads, the Defending Pokémon is now Poisoned and Burned.",
				fr: "Lancez un nombre de pièces équivalent au nombre d'Énergie {G} attachées à Grotadmorv. Si vous obtenez au moins une face, le Pokémon Défenseur est maintenant Empoisonné et Brûlé.",
				de: "Wirf so viele Münzen, wie {G}-Energie an Sleimok angelegt ist. Falls mindestens eine von ihnen „Kopf“ zeigt, ist das Verteidigende Pokémon jetzt vergiftet und verbrannt."
			},

			damage: 10
		},
	],

	weaknesses: [
		{
			type: "Psychic",
			value: "x2"
		},
	],
	retreat: 1,


	variants: [
		{
			type: 'normal',
			thirdParty: {
				tcgplayer: 87620,
				cardmarket: 275095,
				cardtrader: 110115
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				tcgplayer: 87620,
				cardmarket: 275095,
				cardtrader: 110115
			}
		},
	]
}

export default card
