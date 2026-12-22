import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Lopunny LV. 40",
		de: "Schlapor",
		it: "Lopunny",
		es: "Lopunny"
	},

	illustrator: "Kyoko Umemoto",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [428],
	
	hp: 80,

	types: [
		"Colorless"
	],

	evolveFrom: {
		en: "Buneary",
		de: "Haspiror",
		it: "Buneary",
		es: "Buneary"
	},

	stage: "Stage1",

	abilities: [
		{
			type: "Poke-POWER",
			name: {
				en: "Relaxing Shower",
				de: "Entspannungsdusche"
			},
			effect: {
				en: "Once during your turn (before your attack), you may discard an Energy card from your hand. If you do, remove 1 damage counter from each of your Pokémon. This power can't be used if Lopunny is affected by a Special Condition.",
				de: "Einmal während deines Zuges (vor deinem Angriff) kannst du 1 Energiekarte von deiner Hand auf deinen Ablagestapel legen. Wenn du das machst, entferne 1 Schadensmarke von jedem deiner Pokémon. Diese Poké-Power kann nicht benutzt werden, wenn Schlapor von einem Speziellen Zustand betroffen ist."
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
				en: "Hover Heal",
				de: "Heilgleiten",
				it: "Volteggiacura",
				es: "Curación flotante"
			},
			effect: {
				en: "Remove all Special Conditions from Lopunny.",
				de: "Entferne alle Speziellen Zustände von Schlapor."
			},
			damage: 40,

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "+20"
		},
	],

	retreat: 1,

	description: {
		en: "The ears appear to be delicate. If they are touched roughly, it kicks with its graceful legs.",
		de: "Es hat sehr empfindliche Ohren. Fasst man sie zu rau an, wird es mit seinen grazilen Beinen zutreten."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 86827,
				cardmarket: 278893,
				cardtrader: 125726
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278893,
				tcgplayer: 86827,
				cardtrader: 125726
			}
		},
	],

}

export default card
