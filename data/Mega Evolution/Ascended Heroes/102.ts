import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Hitmontop",
		fr: "Kapoera",
		es: "Hitmontop",
		'es-mx': "Hitmontop",
		de: "Kapoera",
		it: "Hitmontop",
		pt: "Hitmontop"
	},

	illustrator: "Kouki Saitou",
	rarity: "Common",
	category: "Pokemon",
	dexId: [237],
	hp: 100,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [{
		cost: ["Colorless"],

		name: {
			en: "Spin and Draw",
			fr: "Virevolte Piocheuse",
			es: "Giro y Robo",
			'es-mx': "Giro y Robo",
			de: "Wirbeln und ziehen",
			it: "Gira e Pesca",
			pt: "Girar e Comprar"
		},

		effect: {
			en: "Shuffle your hand into your deck. Then, draw 6 cards.",
			fr: "Mélangez votre main avec votre deck. Ensuite, piochez 6 cartes.",
			es: "Pon las cartas de tu mano en tu baraja y barájalas todas. Después, roba 6 cartas.",
			'es-mx': "Baraja tu mano en tu mazo. Después, roba 6 cartas.",
			de: "Mische deine Handkarten in dein Deck. Ziehe anschließend 6 Karten.",
			it: "Rimischia le carte che hai in mano nel tuo mazzo. Poi pesca sei carte.",
			pt: "Embaralhe a sua mão no seu baralho. Em seguida, compre 6 cartas."
		}
	}, {
		cost: ["Fighting", "Colorless"],

		name: {
			en: "Low Kick",
			fr: "Balayage",
			es: "Patada Baja",
			'es-mx': "Patada Baja",
			de: "Fußkick",
			it: "Colpo Basso",
			pt: "Rasteira"
		},

		damage: 50
	}],

	weaknesses: [
		{
			type: "Psychic",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "J",

	description: {
		en: "It spins on its horn while dealing out elegant kicks. Its horn grows continuously through its lifetime.",
		fr: "Il assène de gracieux coups de pied tout en tournoyant sur sa corne. Cette dernière continue de pousser tout au long de sa vie.",
		de: "Es dreht sich auf seinem Horn um die eigene Achse und teilt dabei elegante Tritte aus. Das Horn wächst sein ganzes Leben lang weiter."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869713,
			tcgplayer: 675914,
			cardtrader: 370740
		}
	},
	{
		type: "reverse",
		foil: "duskball",
		thirdParty: {
			cardmarket: 870300,
			tcgplayer: 676934,
			cardtrader: 371025
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870299,
			tcgplayer: 677074,
			cardtrader: 371166
		}
	},
],
}

export default card
