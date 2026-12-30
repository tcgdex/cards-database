import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "N's Vanillish",
		fr: "Sorboul de N",
		es: "Vanillish de N",
		'es-mx': "Vanillish de N",
		de: "Ns Gelatroppo",
		it: "Vanillish di N",
		pt: "Vanillish do N"
	},

	evolveFrom: {
		en: "N's Vanillite",
		fr: "Sorbébé de N",
		es: "Vanillite de N",
		'es-mx': "Vanillite de N",
		de: "Ns Gelatini",
		it: "Vanillite di N",
		pt: "Vanillite do N",
	},

	illustrator: "kirisAki",
	rarity: "Common",
	category: "Pokemon",
	dexId: [583],
	hp: 100,
	types: ["Water"],
	stage: "Stage1",

	attacks: [{
		cost: ["Colorless"],

		name: {
			en: "Flop",
			fr: "Flop",
			es: "Vuelta",
			'es-mx': "Desplome",
			de: "Plumps",
			it: "Tonfo",
			pt: "Baque"
		},

		damage: 20
	}, {
		cost: ["Water", "Colorless", "Colorless"],

		name: {
			en: "Sheer Cold",
			fr: "Glaciation",
			es: "Frío Polar",
			'es-mx': "Frío Extremo",
			de: "Eiseskälte",
			it: "Purogelo",
			pt: "Frio Extremo"
		},

		effect: {
			en: "During your opponent's next turn, the Defending Pokémon can't use attacks.",
			fr: "Pendant le prochain tour de votre adversaire, le Pokémon Défenseur ne peut pas utiliser d'attaques.",
			es: "Durante el próximo turno de tu rival, el Pokémon Defensor no puede usar ataques.",
			'es-mx': "Durante el próximo turno de tu rival, el Pokémon Defensor no puede usar ataques.",
			de: "Während des nächsten Zuges deines Gegners kann das Verteidigende Pokémon keine Attacken einsetzen.",
			it: "Durante il prossimo turno del tuo avversario, il Pokémon difensore non può usare attacchi.",
			pt: "Durante o próximo turno do seu oponente, o Pokémon Defensor não poderá usar ataques."
		},

		damage: 60
	}],

	weaknesses: [
		{
			type: "Metal",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "I",

	description: {
		en: "They cool down the surrounding air and create ice particles, which they use to freeze their foes.",
		fr: "Ce Pokémon refroidit l'air ambiant et crée ainsi des petites particules de glace dont il se sert pour geler ses ennemis.",
		de: "Es produziert Eiskörner, indem es die Luft um sich herum abkühlt, und friert mit diesen seine Gegner ein."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869661,
			tcgplayer: 675862,
			cardtrader: 370688
		}
	},
	{
		type: "reverse",
		foil: "pokeball",
		thirdParty: {
			cardmarket: 870216,
			tcgplayer: 676892,
			cardtrader: 370982
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870215,
			tcgplayer: 677032,
			cardtrader: 371123
		}
	},
],
}

export default card