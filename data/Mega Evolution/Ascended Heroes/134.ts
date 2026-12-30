import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Scraggy",
		fr: "Baggiguane",
		es: "Scraggy",
		'es-mx': "Scraggy",
		de: "Zurrokex",
		it: "Scraggy",
		pt: "Scraggy"
	},

	illustrator: "Shimaris Yukichi",
	rarity: "Common",
	category: "Pokemon",
	dexId: [559],
	hp: 80,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [{
		cost: ["Darkness", "Colorless"],

		name: {
			en: "Knock Off",
			fr: "Sabotage",
			es: "Desarme",
			'es-mx': "Desarme",
			de: "Abschlag",
			it: "Privazione",
			pt: "Derrubar"
		},

		effect: {
			en: "Discard a random card from your opponent's hand.",
			fr: "Défaussez au hasard une carte de la main de votre adversaire.",
			es: "Descarta 1 carta aleatoria de la mano de tu rival.",
			'es-mx': "Descarta 1 carta aleatoria de la mano de tu rival.",
			de: "Lege 1 zufällige Karte aus der Hand deines Gegners auf seinen Ablagestapel.",
			it: "Scarta una carta a caso dalla mano del tuo avversario.",
			pt: "Descarte uma carta aleatória da mão do seu oponente."
		},

		damage: 20
	}],

	weaknesses: [
		{
			type: "Grass",
			value: "×2",
		},
	],
	retreat: 2,
	regulationMark: "I",

	description: {
		en: "Its skin has a rubbery elasticity, so it can reduce damage by defensively pulling its skin up to its neck.",
		fr: "Il remonte sa peau jusqu'à son cou pour se protéger. Elle a une constitution élastique qui absorbe les coups.",
		de: "Es nimmt eine Abwehrhaltung ein, indem es seine Haut bis zum Hals hochzieht. Da sie elastisch wie Gummi ist, nimmt es so weniger Schaden."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869745,
			tcgplayer: 675946,
			cardtrader: 370772
		}
	},
	{
		type: "reverse",
		foil: "quickball",
		thirdParty: {
			cardmarket: 870350,
			tcgplayer: 676959,
			cardtrader: 371050
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870349,
			tcgplayer: 677099,
			cardtrader: 371191
		}
	},
],
}

export default card
