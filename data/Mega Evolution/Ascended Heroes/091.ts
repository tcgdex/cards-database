import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Banette",
		fr: "Branette",
		es: "Banette",
		'es-mx': "Banette",
		de: "Banette",
		it: "Banette",
		pt: "Banette"
	},

	evolveFrom: {
		en: "Shuppet",
		fr: "Polichombr",
		es: "Shuppet",
		'es-mx': "Shuppet",
		de: "Shuppet",
		it: "Shuppet",
		pt: "Shuppet",
	},

	illustrator: "Anesaki Dynamic",
	rarity: "Uncommon",
	category: "Pokemon",
	dexId: [354],
	hp: 90,
	types: ["Psychic"],
	stage: "Stage1",

	attacks: [{
		cost: ["Psychic"],

		name: {
			en: "Cursed Words",
			fr: "Paroles Maudites",
			es: "Palabras Malditas",
			'es-mx': "Palabras Malditas",
			de: "Verfluchte Worte",
			it: "Parole Maledette",
			pt: "Rogar Praga"
		},

		effect: {
			en: "Your opponent chooses 3 cards from their hand and shuffles those cards into their deck.",
			fr: "Votre adversaire choisit 3 cartes de sa main et les mélange avec son deck.",
			es: "Tu rival elige 3 cartas de su mano, las pone en su baraja y las baraja todas.",
			'es-mx': "Tu rival elige 3 cartas de su mano, las pone en su mazo y las baraja todas.",
			de: "Dein Gegner wählt 3 Karten aus seiner Hand und mischt jene Karten in sein Deck.",
			it: "Il tuo avversario sceglie tre carte che ha in mano e le rimischia nel suo mazzo.",
			pt: "Seu oponente escolhe 3 cartas da mão dele e embaralha aquelas cartas no baralho dele."
		}
	}, {
		cost: ["Psychic", "Colorless"],

		name: {
			en: "Spooky Shot",
			fr: "Tir Effrayant",
			es: "Disparo Embrujado",
			'es-mx': "Disparo Espeluznante",
			de: "Spukschuss",
			it: "Colpomistero",
			pt: "Tiro Assustador"
		},

		damage: 70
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
		en: "This Pokémon developed from an abandoned doll that amassed a grudge. It is seen in dark alleys.",
		fr: "Ce Pokémon est une poupée abandonnée que la rancune a animée. Il hante les ruelles sombres.",
		de: "Es war einst eine weggeworfene Plüschpuppe, die durch einen tiefen Groll zu einem Pokémon wurde. Man findet es in dunklen Gassen."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869702,
			tcgplayer: 675903,
			cardtrader: 370729
		}
	},
	{
		type: "reverse",
		foil: "duskball",
		thirdParty: {
			cardmarket: 870278,
			tcgplayer: 676923,
			cardtrader: 371014
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870277,
			tcgplayer: 677063,
			cardtrader: 371155
		}
	},
],
}

export default card
