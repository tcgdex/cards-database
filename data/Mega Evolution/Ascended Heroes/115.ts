import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Pancham",
		fr: "Pandespiègle",
		es: "Pancham",
		'es-mx': "Pancham",
		de: "Pam-Pam",
		it: "Pancham",
		pt: "Pancham"
	},

	illustrator: "Minato",
	rarity: "Common",
	category: "Pokemon",
	dexId: [674],
	hp: 70,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [{
		cost: ["Colorless"],

		name: {
			en: "Reckless Charge",
			fr: "Attaque Imprudente",
			es: "Carga Descuidada",
			'es-mx': "Carga Temeraria",
			de: "Waghalsiger Sturmangriff",
			it: "Carica Avventata",
			pt: "Carga Indomável"
		},

		effect: {
			en: "This Pokémon also does 10 damage to itself.",
			fr: "Ce Pokémon s'inflige aussi 10 dégâts.",
			es: "Este Pokémon también se hace 10 puntos de daño a sí mismo.",
			'es-mx': "Este Pokémon también se hace 10 puntos de daño a sí mismo.",
			de: "Dieses Pokémon fügt auch sich selbst 10 Schadenspunkte zu.",
			it: "Questo Pokémon infligge anche 10 danni a se stesso.",
			pt: "Este Pokémon também causa 10 pontos de dano a si mesmo."
		},

		damage: 20
	}],

	weaknesses: [
		{
			type: "Psychic",
			value: "×2",
		},
	],
	retreat: 2,
	regulationMark: "I",

	description: {
		en: "It does its level best to glare and pull a scary face, but it can’t help grinning if anyone pats its head.",
		fr: "Il tente à tout prix de se donner un air menaçant, mais ne peut pas s'empêcher de sourire dès qu'on lui caresse la tête.",
		de: "Es gibt alles, um ein finsteres Gesicht zu machen und sein Gegenüber böse anzustarren, aber wenn es am Kopf gestreichelt wird, muss es unwillkürlich grinsen."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869726,
			tcgplayer: 675927,
			cardtrader: 370753
		}
	},
	{
		type: "reverse",
		foil: "loveball",
		thirdParty: {
			cardmarket: 870318,
			tcgplayer: 676943,
			cardtrader: 371034
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870317,
			tcgplayer: 677083,
			cardtrader: 371175
		}
	},
],
}

export default card
