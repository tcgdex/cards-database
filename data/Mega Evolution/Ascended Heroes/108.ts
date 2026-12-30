import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Groudon",
		fr: "Groudon",
		es: "Groudon",
		'es-mx': "Groudon",
		de: "Groudon",
		it: "Groudon",
		pt: "Groudon"
	},

	illustrator: "Kazumasa Yasukuni",
	rarity: "Rare",
	category: "Pokemon",
	dexId: [383],
	hp: 140,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [{
		cost: ["Fighting", "Fighting", "Colorless"],

		name: {
			en: "Hammer In",
			fr: "Enfoncement",
			es: "Martillear",
			'es-mx': "Martillar",
			de: "Einhämmern",
			it: "Martello",
			pt: "Martelada"
		},

		damage: 80
	}, {
		cost: ["Fighting", "Fighting", "Colorless", "Colorless"],

		name: {
			en: "Megaton Fall",
			fr: "Chute Mégatonne",
			es: "Caída Megatón",
			'es-mx': "Caída Megatón",
			de: "Megatonnenfall",
			it: "Caduta Megatonica",
			pt: "Queda do Megaton"
		},

		effect: {
			en: "This Pokémon also does 30 damage to itself.",
			fr: "Ce Pokémon s'inflige aussi 30 dégâts.",
			es: "Este Pokémon también se hace 30 puntos de daño a sí mismo.",
			'es-mx': "Este Pokémon también se hace 30 puntos de daño a sí mismo.",
			de: "Dieses Pokémon fügt auch sich selbst 30 Schadenspunkte zu.",
			it: "Questo Pokémon infligge anche 30 danni a se stesso.",
			pt: "Este Pokémon também causa 30 pontos de dano a si mesmo."
		},

		damage: 150
	}],

	weaknesses: [
		{
			type: "Grass",
			value: "×2",
		},
	],
	retreat: 3,
	regulationMark: "J",

	description: {
		en: "Said to have expanded the lands by evaporating water with raging heat. It battled titanically with Kyogre.",
		fr: "Ennemi juré de Kyogre, sa haute chaleur corporelle aurait fait évaporer l'eau et permis aux continents de s'étendre.",
		de: "Sein Feuer erschuf einst das Land. Es und Kyogre lieferten sich einen langen Kampf."
	},

	variants: [
	{
		type: "holo",
		thirdParty: {
			cardmarket: 869719,
			tcgplayer: 675920,
			cardtrader: 370746
		}
	},
	{
		type: "reverse",
		foil: "duskball",
		thirdParty: {
			cardmarket: 870310,
			tcgplayer: 676939,
			cardtrader: 371030
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870309,
			tcgplayer: 677079,
			cardtrader: 371171
		}
	},
],
}

export default card
