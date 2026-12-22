import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	description: {
		en: "Created from the DNA of Mew, this Pokémon is a dangerous combination of overwhelming power and a savage heart.",
		fr: "Créé à partir des gènes de Mew, ce Pokémon est doté d'une puissance remarquable et animé par une grande férocité."
	},

	name: {
		en: "Mewtwo",
		fr: "Mewtwo",
		de: "Mewtu",
		es: "Mewtwo",
		it: "Mewtwo",
		'es-mx': "Mewtwo",
		pt: "Mewtwo"
	},

	illustrator: "nagimiso",
	rarity: "Rare",
	category: "Pokemon",
	dexId: [150],
	hp: 130,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [{
		name: {
			en: "Empower",
			fr: "Renforcement",
			de: "Ermächtigen",
			es: "Empoderar",
			it: "Donapotere",
			'es-mx': "Empoderamiento",
			pt: "Empoderar"
		},

		effect: {
			en: "Attach up to 2 Basic Energy cards from your discard pile to 1 of your Pokémon.",
			fr: "Attachez jusqu'à 2 cartes Énergie de base de votre pile de défausse à l'un de vos Pokémon.",
			de: "Lege bis zu 2 Basis-Energiekarten aus deinem Ablagestapel an 1 deiner Pokémon an.",
			es: "Une hasta 2 cartas de Energía Básica de tu pila de descartes a uno de tus Pokémon.",
			it: "Assegna a uno dei tuoi Pokémon fino a due carte Energia base dalla tua pila degli scarti.",
			'es-mx': "Une hasta 2 cartas de Energía Básica de tu pila de descartes a 1 de tus Pokémon.",
			pt: "Ligue até 2 cartas de Energia Básica da sua pilha de descarte a 1 dos seus Pokémon."
		},

		cost: ["Psychic"]
	}, {
		name: {
			en: "Psydrive",
			fr: "Psykoforce",
			de: "Psycho-Antrieb",
			es: "Guía Psi",
			it: "Psicomotore",
			'es-mx': "Psicofuerza",
			pt: "Controle Psíquico"
		},

		effect: {
			en: "Discard an Energy from this Pokémon.",
			fr: "Défaussez une Énergie de ce Pokémon.",
			de: "Lege 1 Energie von diesem Pokémon auf deinen Ablagestapel.",
			es: "Descarta 1 Energía de este Pokémon.",
			it: "Scarta un'Energia da questo Pokémon.",
			'es-mx': "Descarta 1 Energía de este Pokémon.",
			pt: "Descarte uma Energia deste Pokémon."
		},

		damage: 120,
		cost: ["Psychic", "Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "J",
	variants: [
		{
			type: "normal",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907670,
				tcgplayer: 716462,
				cardtrader: 406724
			}
		}
	],
}

export default card
