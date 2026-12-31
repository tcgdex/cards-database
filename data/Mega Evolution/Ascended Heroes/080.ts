import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Togepi",
		fr: "Togepi",
		es: "Togepi",
		'es-mx': "Togepi",
		de: "Togepi",
		it: "Togepi",
		pt: "Togepi"
	},

	illustrator: "Yoko Hishida",
	rarity: "Common",
	category: "Pokemon",
	dexId: [175],
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [{
		cost: ["Colorless", "Colorless"],

		name: {
			en: "Pound",
			fr: "Écras'Face",
			es: "Destructor",
			'es-mx': "Destructor",
			de: "Klaps",
			it: "Botta",
			pt: "Pancada"
		},

		damage: 30
	}],

	weaknesses: [
		{
			type: "Metal",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "H",

	description: {
		en: "The shell seems to be filled with joy. It is said that it will share good luck when treated kindly.",
		fr: "Sa coquille est remplie de joie. On dit que s'il est bien traité, il porte chance.",
		de: "Seine Schale ist voll von Freude. Es heißt, wenn man es freundlich und gut behandelt, teile es sein Glück."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869691,
			tcgplayer: 675892,
			cardtrader: 370718
		}
	},
	{
		type: "reverse",
		foil: "loveball",
		thirdParty: {
			cardmarket: 870260,
			tcgplayer: 676914,
			cardtrader: 371004
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870259,
			tcgplayer: 677054,
			cardtrader: 371145
		}
	},
],
}

export default card
