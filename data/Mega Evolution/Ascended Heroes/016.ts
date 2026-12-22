import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Budew",
		fr: "Rozbouton",
		es: "Budew",
		'es-mx': "Budew",
		de: "Knospi",
		it: "Budew",
		pt: "Budew"
	},

	illustrator: "Yoriyuki Ikegami",
	rarity: "Common",
	category: "Pokemon",
	dexId: [406],
	hp: 30,
	types: ["Grass"],
	stage: "Basic",

	attacks: [{
		name: {
			en: "Itchy Pollen",
			fr: "Pollen Démangeant",
			es: "Polen Picazón",
			'es-mx': "Polen Picazón",
			de: "Juckende Pollen",
			it: "Polline Urticante",
			pt: "Comichão de Pólen"
		},

		effect: {
			en: "During your opponent's next turn, they can't play any Item cards from their hand.",
			fr: "Pendant le prochain tour de votre adversaire, il ne peut pas jouer de cartes Objet de sa main.",
			es: "Durante el próximo turno de tu rival, este no puede jugar ninguna carta de Objeto de su mano.",
			'es-mx': "Durante el próximo turno de tu rival, este no puede jugar ninguna carta de Objeto de su mano.",
			de: "Dein Gegner kann während seines nächsten Zuges keine Itemkarten aus seiner Hand spielen.",
			it: "Durante il suo prossimo turno, il tuo avversario non può giocare le carte Strumento che ha in mano.",
			pt: "Durante o próximo turno do seu oponente, ele não poderá jogar nenhuma carta de Item da mão dele."
		},

		damage: 10
	}],

	weaknesses: [
		{
			type: "Fire",
			value: "×2",
		},
	],
	retreat: 0,
	regulationMark: "H",

	description: {
		en: "The pollen it releases contains poison. If this Pokémon is raised on clean water, the poison’s toxicity is increased.",
		fr: "Plus l'eau dont il se nourrit est pure, plus le niveau de toxicité du pollen qu'il répand est élevé.",
		de: "Es verstreut giftigen Pollen. Je sauberer das Wasser war, mit dem es gegossen wurde, desto stärker ist der Giftstoff."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 869627,
				tcgplayer: 675828,
				cardtrader: 370655
			}
		},
		{
			type: "reverse",
			foil: "friendball",
			thirdParty: {
				cardmarket: 870162,
				tcgplayer: 676865,
				cardtrader: 370955
			}
		},
		{
			type: "reverse",
			foil: "energy",
			thirdParty: {
				cardmarket: 870161,
				tcgplayer: 677005,
				cardtrader: 371096
			}
		},
	],
}

export default card
