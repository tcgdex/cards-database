import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Entei",
		fr: "Entei",
		es: "Entei",
		'es-mx': "Entei",
		de: "Entei",
		it: "Entei",
		pt: "Entei"
	},

	illustrator: "Kazumasa Yasukuni",
	rarity: "Rare",
	category: "Pokemon",
	dexId: [244],
	hp: 140,
	types: ["Fire"],
	stage: "Basic",

	attacks: [{
		cost: ["Fire", "Fire"],

		name: {
			en: "Flare Fall",
			fr: "Cascade Flamboyante",
			es: "Cascada Abrasadora",
			'es-mx': "Declive Ardiente",
			de: "Flammenfall",
			it: "Fuococaduta",
			pt: "Queda Ígnea"
		},

		effect: {
			en: "If you have at least 4 {R} Energy in play, this attack does 90 more damage.",
			fr: "Si vous avez au moins 4 Énergies {R} en jeu, cette attaque inflige 90 dégâts supplémentaires.",
			es: "Si tienes por lo menos 4 Energías {R} en juego, este ataque hace 90 puntos de daño más.",
			'es-mx': "Si tienes al menos 4 Energías {R} en juego, este ataque hace 90 puntos de daño más.",
			de: "Wenn du mindestens 4 {R}-Energien im Spiel hast, fügt diese Attacke 90 Schadenspunkte mehr zu.",
			it: "Se hai almeno quattro Energie {R} in gioco, questo attacco infligge 90 danni in più.",
			pt: "Se você tiver pelo menos 4 Energias {R} em jogo, este ataque causará 90 pontos de dano a mais."
		},

		damage: "30+"
	}],

	weaknesses: [
		{
			type: "Water",
			value: "×2",
		},
	],
	retreat: 3,
	regulationMark: "I",

	description: {
		en: "A Pokémon that races across the land. It is said that one is born every time a new volcano appears.",
		fr: "Un Pokémon qui parcourt le monde. On dit qu'il en naît un à chaque fois qu'un volcan apparaît.",
		de: "Dieses Pokémon jagt über das Land. Man sagt, in jedem neuen Vulkan wird ein Entei geboren."
	},

	variants: [
	{
		type: "holo",
		thirdParty: {
			cardmarket: 869636,
			tcgplayer: 675837,
			cardtrader: 370663
		}
	},
	{
		type: "reverse",
		foil: "quickball",
		thirdParty: {
			cardmarket: 870178,
			tcgplayer: 676873,
			cardtrader: 370963
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870177,
			tcgplayer: 677013,
			cardtrader: 371104
		}
	},
],
}

export default card
