import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Beartic",
		fr: "Polagriffe",
		es: "Beartic",
		it: "Beartic",
		pt: "Beartic",
		de: "Siberio"
	},

	illustrator: "Kouki Saitou",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [
		614,
	],

	hp: 130,

	types: [
		"Water",
	],

	evolveFrom: {
		en: "Cubchoo",
		fr: "Polarhume",
		de: "Petznief",
		it: "Cubchoo",
		es: "Cubchoo"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Water",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Sheer Cold",
				fr: "Glaciation",
				de: "Eiseskälte",
				it: "Purogelo",
				es: "Frío Polar"
			},
			effect: {
				en: "The Defending Pokémon can't attack during your opponent's next turn.",
				fr: "Le Pokémon Défenseur ne peut pas attaquer pendant le prochain tour de votre adversaire.",
				de: "Das Verteidigende Pokémon kann während des nächsten Zuges deines Gegners nicht angreifen."
			},
			damage: 50,

		},
		{
			cost: [
				"Water",
				"Water",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Icicle Crash",
				fr: "Chute Glace",
				de: "Eiszapfhagel",
				it: "Scagliagelo",
				es: "Chuzos"
			},
			effect: {
				en: "This attack's damage isn't affected by Resistance.",
				fr: "Les dégâts de cette attaque ne sont pas affectés par la Résistance.",
				de: "Der Schaden dieses Angriffs wird durch Resistenz nicht verändert."
			},
			damage: 80,

		},
	],

	weaknesses: [
		{
			type: "Metal",
			value: "×2"
		},
	],

	retreat: 3,

	description: {
		en: "It can make its breath freeze at will. Very able in the water, it swims around in northern seas and catches prey.",
		de: "Kann seinen eigenen Atem zum Gefrieren bringen. Es schwimmt auf der Suche nach Beute die nördlichen Meere ab."
	},

	variants: [
		{
			type: 'holo',
			thirdParty: {
				cardmarket: 279995,
				tcgplayer: 83751,
				cardtrader: 118157
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 279995,
				tcgplayer: 83751,
				cardtrader: 118157
			}
		},
	],
}

export default card
