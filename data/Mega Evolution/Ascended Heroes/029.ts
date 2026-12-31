import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Tepig",
		fr: "Gruikui",
		es: "Tepig",
		'es-mx': "Tepig",
		de: "Floink",
		it: "Tepig",
		pt: "Tepig"
	},

	illustrator: "Uninori",
	rarity: "Common",
	category: "Pokemon",
	dexId: [498],
	hp: 80,
	types: ["Fire"],
	stage: "Basic",

	attacks: [{
		cost: ["Fire"],

		name: {
			en: "Steady Firebreathing",
			fr: "Crachage de Feu Régulier",
			es: "Lanzallamas Continuo",
			'es-mx': "Escupefuego",
			de: "Stetiger Feuerhauch",
			it: "Soffiofuoco Mirato",
			pt: "Hálito de Fogo Constante"
		},

		damage: 20
	}],

	weaknesses: [
		{
			type: "Water",
			value: "×2",
		},
	],
	retreat: 2,
	regulationMark: "J",

	description: {
		en: "It can deftly dodge its foe’s attacks while shooting fireballs from its nose. It roasts berries before it eats them.",
		fr: "Il évite agilement les attaques ennemies et lance des boules de feu par le groin. Il aime griller des Baies pour les manger.",
		de: "Es weicht flink gegnerischen Angriffen aus und schießt Feuerbälle aus seinem Rüssel. Bevor es Beeren verspeist, röstet es sie mit Flammen."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869640,
			tcgplayer: 675841,
			cardtrader: 370667
		}
	},
	{
		type: "reverse",
		foil: "friendball",
		thirdParty: {
			cardmarket: 870184,
			tcgplayer: 676876,
			cardtrader: 370966
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870183,
			tcgplayer: 677016,
			cardtrader: 371107
		}
	},
	{
		type: "holo",
		foil: "cosmos",
		thirdParty: {
			cardmarket: 878075,
			tcgplayer: 681895
		}
	},
],
}

export default card
