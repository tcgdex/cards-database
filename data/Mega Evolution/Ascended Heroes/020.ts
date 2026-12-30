import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Charmander",
		fr: "Salamèche",
		es: "Charmander",
		'es-mx': "Charmander",
		de: "Glumanda",
		it: "Charmander",
		pt: "Charmander"
	},

	illustrator: "Orca",
	rarity: "Common",
	category: "Pokemon",
	dexId: [4],
	hp: 80,
	types: ["Fire"],
	stage: "Basic",

	attacks: [{
		cost: ["Fire", "Colorless"],

		name: {
			en: "Fire Claws",
			fr: "Griffes Enflammées",
			es: "Garras de Fuego",
			'es-mx': "Garras de Fuego",
			de: "Feuerkrallen",
			it: "Artigli Infuocati",
			pt: "Garras de Fogo"
		},

		damage: 30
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
		en: "The flame on its tail indicates Charmander’s life force. If it is healthy, the flame burns brightly.",
		fr: "La flamme sur la queue de Salamèche représente son énergie vitale. Elle brûle plus fort quand ce dernier est en pleine forme.",
		de: "Die Flamme auf seiner Schwanzspitze ist ein Zeichen seiner Lebensenergie. Ist es gesund, lodert sie kräftig."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869631,
			tcgplayer: 675832,
			cardtrader: 370659
		}
	},
	{
		type: "reverse",
		foil: "friendball",
		thirdParty: {
			cardmarket: 870170,
			tcgplayer: 676869,
			cardtrader: 370959
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870169,
			tcgplayer: 677009,
			cardtrader: 371100
		}
	},
	{
		type: "holo",
		foil: "cosmos",
		thirdParty: {
			cardmarket: 870111,
			tcgplayer: 677398
		}
	},
],
}

export default card
