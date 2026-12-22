import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Toxicroak LV. 44",
		de: "Toxiquak",
		it: "Toxicroak",
		es: "Toxicroak"
	},

	illustrator: "Kouki Saitou",
	rarity: "Holo Rare",
	category: "Pokemon",
	set: Set,

	dexId: [454],
	
	hp: 90,

	types: [
		"Fighting"
	],

	evolveFrom: {
		en: "Croagunk",
		de: "Glibunkel",
		it: "Croagunk",
		es: "Croagunk"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Fighting",
			],
			name: {
				en: "Corner",
				de: "Bedrängen",
				it: "Trappola",
				es: "Arrinconar"
			},
			effect: {
				en: "The Defending Pokémon can't retreat during your opponent's next turn.",
				de: "Das Verteidigende Pokémon kann sich im nächsten Zug deines Gegners nicht zurückziehen."
			},
			damage: 20,

		},
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Convert Blow",
				de: "Umwandlungsschlag",
				it: "Convertisoffio",
				es: "Convertir golpe"
			},
			effect: {
				en: "If Toxicroak has any Psychic Energy attached to it, the Defending Pokémon is now Poisoned. If Toxicroak has any Fighting Energy attached to it, this attack does 30 damage plus 30 more damage.",
				de: "Wenn an Toxiquak mindestens 1 {P}-Energie angelegt ist, ist das Verteidigende Pokémon jetzt vergiftet. Wenn an Toxiquak mindestens 1 {F}-Energie angelegt ist, fügt dieser Angriff 30 Schadenspunkte plus 30 weitere Schadenspunkte zu."
			},
			damage: "30+",

		},
	],

	weaknesses: [
		{
			type: "Psychic",
			value: "+20"
		},
	],

	retreat: 1,

	description: {
		en: "It has a poison sac at its throat. When it croaks, the stored poison is churned for more potency.",
		de: "Verfügt über einen Giftsack an seiner Kehle. Quakt es, schäumt das Gift und wird so noch stärker."
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 90009,
				cardmarket: 278883,
				cardtrader: 125706
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278883,
				tcgplayer: 90009,
				cardtrader: 125706
			}
		},
	],

}

export default card
