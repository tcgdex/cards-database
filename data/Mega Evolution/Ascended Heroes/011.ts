import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Wurmple",
		fr: "Chenipotte",
		es: "Wurmple",
		'es-mx': "Wurmple",
		de: "Waumpel",
		it: "Wurmple",
		pt: "Wurmple"
	},

	illustrator: "USGMEN",
	rarity: "Common",
	category: "Pokemon",
	dexId: [265],
	hp: 60,
	types: ["Grass"],
	stage: "Basic",

	attacks: [{
		cost: ["Grass"],

		name: {
			en: "Bug Bite",
			fr: "Piqûre",
			es: "Picadura",
			'es-mx': "Picadura",
			de: "Käferbiss",
			it: "Coleomorso",
			pt: "Picada"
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
	regulationMark: "I",

	description: {
		en: "It loves to eat leaves. If it is attacked by a Starly, it will defend itself with its spiked rear.",
		fr: "Il adore manger des feuilles. Si un Étourmi l'attaque, il riposte avec les piquants de son postérieur.",
		de: "Es isst am liebsten Blätter. Wird es von einem Staralili angegriffen, verteidigt es sich mit Stacheln."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 869622,
				tcgplayer: 675823,
				cardtrader: 370650
			}
		},
		{
			type: "reverse",
			foil: "loveball",
			thirdParty: {
				cardmarket: 870152,
				tcgplayer: 676860,
				cardtrader: 370950
			}
		},
		{
			type: "reverse",
			foil: "energy",
			thirdParty: {
				cardmarket: 870151,
				tcgplayer: 677000,
				cardtrader: 371091
			}
		},
	],
}

export default card
