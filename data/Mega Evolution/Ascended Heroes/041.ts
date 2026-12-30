import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Totodile",
		fr: "Kaiminus",
		es: "Totodile",
		'es-mx': "Totodile",
		de: "Karnimani",
		it: "Totodile",
		pt: "Totodile"
	},

	illustrator: "REND",
	rarity: "Common",
	category: "Pokemon",
	dexId: [158],
	hp: 80,
	types: ["Water"],
	stage: "Basic",

	attacks: [{
		cost: ["Water", "Water"],

		name: {
			en: "Slight Intrusion",
			fr: "Légère Intrusion",
			es: "Ligera Intromisión",
			'es-mx': "Algo Metiche",
			de: "Vorwagen",
			it: "Coinvolgimento",
			pt: "Leve Invasão"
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

		damage: 40
	}],

	weaknesses: [
		{
			type: "Lightning",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "J",

	description: {
		en: "It is small but rough and tough. It won't hesitate to take a bite out of anything that moves.",
		fr: "Ce Pokémon est très turbulent malgré sa petite taille. Dès qu'il voit quelque chose bouger, son premier réflexe est de mordre.",
		de: "Dieses Pokémon ist trotz seiner geringen Größe sehr wild. Sobald es sieht, dass sich etwas bewegt, schnappt es danach."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869652,
			tcgplayer: 675853,
			cardtrader: 370679
		}
	},
	{
		type: "reverse",
		foil: "friendball",
		thirdParty: {
			cardmarket: 870204,
			tcgplayer: 676886,
			cardtrader: 370976
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870203,
			tcgplayer: 677026,
			cardtrader: 371117
		}
	},
	{
		type: "holo",
		foil: "cosmos",
		thirdParty: {
			cardmarket: 878076,
			tcgplayer: 680710
		}
	},
],
}

export default card
