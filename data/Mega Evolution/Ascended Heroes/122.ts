import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Okidogi",
		fr: "Félicanis",
		es: "Okidogi",
		'es-mx': "Okidogi",
		de: "Boninu",
		it: "Okidogi",
		pt: "Okidogi"
	},

	illustrator: "Mitsuhiro Arita",
	rarity: "Rare",
	category: "Pokemon",
	dexId: [1014],
	hp: 140,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [{
		cost: ["Fighting"],

		name: {
			en: "Light Punch",
			fr: "Poing Léger",
			es: "Puño Ligero",
			'es-mx': "Puño Ligero",
			de: "Leichter Hieb",
			it: "Pugnetto",
			pt: "Soco de Luz"
		},

		damage: 20
	}, {
		cost: ["Fighting", "Fighting", "Colorless"],

		name: {
			en: "Settle the Score",
			fr: "Règlement de Comptes",
			es: "Ajustar Cuentas",
			'es-mx': "Ajuste de Cuentas",
			de: "Rechnung begleichen",
			it: "Saldaconto",
			pt: "Acerto de Contas"
		},

		effect: {
			en: "This attack does 60 more damage for each Prize card your opponent took during their last turn.",
			fr: "Cette attaque inflige 60 dégâts supplémentaires pour chaque carte Récompense que votre adversaire a récupérée pendant son dernier tour.",
			es: "Este ataque hace 60 puntos de daño más por cada carta de Premio que haya cogido tu rival durante su último turno.",
			'es-mx': "Este ataque hace 60 puntos de daño más por cada carta de Premio que tomó tu rival durante su último turno.",
			de: "Diese Attacke fügt für jede von deinem Gegner während seines letzten Zuges genommene Preiskarte 60 Schadenspunkte mehr zu.",
			it: "Questo attacco infligge 60 danni in più per ogni carta Premio presa dal tuo avversario durante il suo ultimo turno.",
			pt: "Este ataque causa 60 pontos de dano a mais para cada carta de Prêmio que seu oponente pegou durante o último turno dele."
		},

		damage: "80+"
	}],

	weaknesses: [
		{
			type: "Psychic",
			value: "×2",
		},
	],
	retreat: 3,
	regulationMark: "I",

	description: {
		en: "Okidogi is a ruffian with a short temper. It can pulverize anything by swinging around the chain on its neck.",
		fr: "Ce Pokémon violent a le sang qui lui monte facilement à la tête. Il détruit tout sur son passage en faisant tourner la chaîne autour de son cou.",
		de: "Diesem ungehobelten Pokémon steigt das Blut schnell zu Kopf. Es schwingt die Kette an seinem Hals, um alles zu zerstören."
	},

	variants: [
	{
		type: "holo",
		thirdParty: {
			cardmarket: 869733,
			tcgplayer: 675934,
			cardtrader: 370760
		}
	},
	{
		type: "reverse",
		foil: "friendball",
		thirdParty: {
			cardmarket: 870328,
			tcgplayer: 676948,
			cardtrader: 371039
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870327,
			tcgplayer: 677088,
			cardtrader: 371180
		}
	},
],
}

export default card
