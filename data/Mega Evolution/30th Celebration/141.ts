import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	description: {
		en: "Living with a savage, seafaring people has toughened this Pokémon's body so much that parts of it have turned to iron.",
		fr: "Après avoir longtemps vécu avec une tribu de barbares des mers, il est devenu plus musclé, et des éléments métalliques lui ont poussé ici et là."
	},

	name: {
		en: "Galarian Meowth",
		fr: "Miaouss de Galar",
		de: "Galar-Mauzi",
		es: "Meowth de Galar",
		it: "Meowth di Galar",
		'es-mx': "Meowth de Galar",
		pt: "Meowth de Galar"
	},

	illustrator: "OKUBO",
	rarity: "Illustration rare",
	category: "Pokemon",
	dexId: [52],

	cameoDexIds: [52],

	hp: 70,
	types: ["Metal"],
	stage: "Basic",

	attacks: [{
		name: {
			en: "Pay Day",
			fr: "Jackpot",
			de: "Zahltag",
			es: "Día de Pago",
			it: "Giornopaga",
			'es-mx': "Día de Pago",
			pt: "Dia de Pagamento"
		},

		effect: {
			en: "Draw a card.",
			fr: "Piochez une carte.",
			de: "Ziehe 1 Karte.",
			es: "Roba 1 carta.",
			it: "Pesca una carta.",
			'es-mx': "Roba 1 carta.",
			pt: "Compre uma carta."
		},

		damage: 10,
		cost: ["Colorless"]
	}, {
		name: {
			en: "Treasure Rush",
			fr: "Ruée au Trésor",
			de: "Schatzhatz",
			es: "Embestida Tesoro",
			it: "Sfrecciatesoro",
			'es-mx': "Embestida del Tesoro",
			pt: "Corrida ao Tesouro"
		},

		effect: {
			en: "This attack does 10 damage for each card in your hand.",
			fr: "Cette attaque inflige 10 dégâts pour chaque carte dans votre main.",
			de: "Diese Attacke fügt für jede Karte auf deiner Hand 10 Schadenspunkte zu.",
			es: "Este ataque hace 10 puntos de daño por cada carta en tu mano.",
			it: "Questo attacco infligge 10 danni per ogni carta che hai in mano.",
			'es-mx': "Este ataque hace 10 puntos de daño por cada carta en tu mano.",
			pt: "Este ataque causa 10 pontos de dano para cada carta na sua mão."
		},

		damage: "10×",
		cost: ["Metal"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "J",
	variants: [
		{
			type: "holo",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907749,
				tcgplayer: 716226,
				cardtrader: 406802
			}
		}
	],
}

export default card
