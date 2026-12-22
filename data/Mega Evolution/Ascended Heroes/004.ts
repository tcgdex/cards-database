import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Erika's Bellsprout",
		fr: "Chétiflor d'Erika",
		es: "Bellsprout de Erika",
		'es-mx': "Bellsprout de Erika",
		de: "Erikas Knofensa",
		it: "Bellsprout di Erika",
		pt: "Bellsprout da Érica"
	},

	illustrator: "sui",
	rarity: "Common",
	category: "Pokemon",
	dexId: [69],
	hp: 60,
	types: ["Grass"],
	stage: "Basic",

	attacks: [{
		cost: ["Grass"],

		name: {
			en: "Vine Slap",
			fr: "Gifle de Liane",
			es: "Bofetón Látigo",
			'es-mx': "Lianazo",
			de: "Rankenklatscher",
			it: "Lianasberla",
			pt: "Tapa de Vinhas"
		},

		damage: 20
	}],

	weaknesses: [
		{
			type: "Fire",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "J",

	description: {
		en: "Even though its body is extremely skinny, it is blindingly fast when catching its prey.",
		fr: "Même si son corps est très frêle, ce Pokémon attrape ses proies en bougeant à une vitesse vertigineuse.",
		de: "Obwohl sein Körper sehr schmal ist, schnappt es sich seine Beute mit Bewegungen, die so schnell sind, dass man sie mit bloßem Auge kaum sieht."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 869615,
				tcgplayer: 675816,
				cardtrader: 370643
			}
		},
		{
			type: "reverse",
			foil: "pokeball",
			thirdParty: {
				cardmarket: 870140,
				tcgplayer: 676854,
				cardtrader: 370944
			}
		},
		{
			type: "reverse",
			foil: "energy",
			thirdParty: {
				cardmarket: 870139,
				tcgplayer: 676994,
				cardtrader: 371085
			}
		},
	],
}

export default card
