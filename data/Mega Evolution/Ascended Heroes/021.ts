import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Charmeleon",
		fr: "Reptincel",
		es: "Charmeleon",
		'es-mx': "Charmeleon",
		de: "Glutexo",
		it: "Charmeleon",
		pt: "Charmeleon"
	},

	evolveFrom: {
		en: "Charmander",
		fr: "Salamèche",
		es: "Charmander",
		'es-mx': "Charmander",
		de: "Glumanda",
		it: "Charmander",
		pt: "Charmander",
	},

	illustrator: "Julie Hang",
	rarity: "Uncommon",
	category: "Pokemon",
	dexId: [5],
	hp: 100,
	types: ["Fire"],
	stage: "Stage1",

	attacks: [{
		cost: ["Fire", "Colorless"],

		name: {
			en: "Heat Blast",
			fr: "Explosion de Chaleur",
			es: "Explosión de Calor",
			'es-mx': "Explosión Ígnea",
			de: "Hitzestoß",
			it: "Caldobomba",
			pt: "Raio de Calor"
		},

		damage: 50
	}],

	weaknesses: [
		{
			type: "Water",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "J",

	description: {
		en: "It lashes about with its tail to knock down its foe. It then tears up the fallen opponent with sharp claws.",
		fr: "Il se sert de sa queue pour faire tomber ses adversaires. Une fois qu'ils sont au sol, il les lacère de ses griffes acérées.",
		de: "Es schlägt mit dem Schwanz um sich und stößt damit seine Gegner um. Anschließend zerfetzt es die Gegner mit seinen scharfen Klauen."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869632,
			tcgplayer: 675833,
			cardtrader: 370660
		}
	},
	{
		type: "reverse",
		foil: "friendball",
		thirdParty: {
			cardmarket: 870172,
			tcgplayer: 676870,
			cardtrader: 370960
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870171,
			tcgplayer: 677010,
			cardtrader: 371101
		}
	},
],
}

export default card
