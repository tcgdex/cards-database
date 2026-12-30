import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Team Rocket's Exeggcute",
		fr: "Noeunoeuf de la Team Rocket",
		es: "Exeggcute del Team Rocket",
		'es-mx': "Exeggcute del Equipo Rocket",
		de: "Team Rockets Owei",
		it: "Exeggcute del Team Rocket",
		pt: "Exeggcute da Equipe Rocket"
	},

	illustrator: "Gapao",
	rarity: "Common",
	category: "Pokemon",
	dexId: [102],
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [{
		cost: ["Psychic"],

		name: {
			en: "Focused Wish",
			fr: "Vœu Fervent",
			es: "Intenso Deseo",
			'es-mx': "Deseo Enfocado",
			de: "Gezielter Wunsch",
			it: "Intensiderio",
			pt: "Desejo Direcionado"
		},

		effect: {
			en: "Flip a coin. If heads, this attack does 20 more damage.",
			fr: "Lancez une pièce. Si c'est face, cette attaque inflige 20 dégâts supplémentaires.",
			es: "Lanza 1 moneda. Si sale cara, este ataque hace 20 puntos de daño más.",
			'es-mx': "Lanza 1 moneda. Si sale cara, este ataque hace 20 puntos de daño más.",
			de: "Wirf 1 Münze. Bei Kopf fügt diese Attacke 20 Schadenspunkte mehr zu.",
			it: "Lancia una moneta. Se esce testa, questo attacco infligge 20 danni in più.",
			pt: "Jogue uma moeda. Se sair cara, este ataque causará 20 pontos de dano a mais."
		},

		damage: "10+"
	}],

	weaknesses: [
		{
			type: "Darkness",
			value: "×2",
		},
	],
	resistances: [
		{
			type: "Fighting",
			value: "-30",
		},
	],
	retreat: 1,
	regulationMark: "I",

	description: {
		en: "Using telepathy only fellow Exeggcute can pick up on, they always form a cluster of six.",
		fr: "En utilisant un pouvoir télépathique que seuls les Noeunoeuf perçoivent, ses six têtes peuvent rester groupées en toutes circonstances.",
		de: "Die Köpfe nutzen untereinander Telepathie, die nur sie wahrnehmen können, um stets eine Gruppe von sechs Exemplaren zu bilden."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869688,
			tcgplayer: 675889,
			cardtrader: 370715
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870255,
			tcgplayer: 677052,
			cardtrader: 371143
		}
	},
	{
		type: "reverse",
		foil: "team-rocket",
		thirdParty: {
			cardmarket: 870256,
			tcgplayer: 676912,
			cardtrader: 371002
		}
	},
],
}

export default card
