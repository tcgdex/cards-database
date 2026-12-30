import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Misdreavus",
		fr: "Feuforêve",
		es: "Misdreavus",
		'es-mx': "Misdreavus",
		de: "Traunfugil",
		it: "Misdreavus",
		pt: "Misdreavus"
	},

	illustrator: "Kazuhisa Uragami",
	rarity: "Common",
	category: "Pokemon",
	dexId: [200],
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [{
		cost: ["Psychic"],

		name: {
			en: "Ascension",
			fr: "Ascension",
			es: "Ascensión",
			'es-mx': "Ascensión",
			de: "Aufstieg",
			it: "Ascensione",
			pt: "Ascensão"
		},

		effect: {
			en: "Search your deck for a card that evolves from this Pokémon and put it onto this Pokémon to evolve it. Then, shuffle your deck.",
			fr: "Cherchez dans votre deck une carte qui évolue de ce Pokémon, puis placez-la sur ce Pokémon pour le faire évoluer. Mélangez ensuite votre deck.",
			es: "Busca en tu baraja 1 carta que evolucione de este Pokémon y ponla sobre este Pokémon para hacerlo evolucionar. Después, baraja las cartas de tu baraja.",
			'es-mx': "Busca en tu mazo 1 carta que evolucione de este Pokémon y ponla sobre este Pokémon para hacerlo evolucionar. Después, baraja tu mazo.",
			de: "Durchsuche dein Deck nach 1 Karte, die sich aus diesem Pokémon entwickelt, und lege sie auf dieses Pokémon, um es zu entwickeln. Mische anschließend dein Deck.",
			it: "Cerca nel tuo mazzo una carta che si evolve da questo Pokémon e mettila sopra questo Pokémon per farlo evolvere. Poi rimischia il tuo mazzo.",
			pt: "Procure por uma carta no seu baralho que evolua deste Pokémon e coloque-a sobre este Pokémon para evoluí-lo. Em seguida, embaralhe o seu baralho."
		}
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
		en: "It loves to bite and yank people's hair from behind without warning, just to see their shocked reactions.",
		fr: "Il adore mordre les gens et leur tirer les cheveux par surprise, juste pour voir leur réaction.",
		de: "Es zieht Leute gerne von hinten an den Haaren oder beißt sich plötzlich in ihren Schopf fest, um sich an der verdutzten Reaktion zu erfreuen."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869696,
			tcgplayer: 675897,
			cardtrader: 370723
		}
	},
	{
		type: "reverse",
		foil: "duskball",
		thirdParty: {
			cardmarket: 870268,
			tcgplayer: 676918,
			cardtrader: 371009
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870267,
			tcgplayer: 677058,
			cardtrader: 371150
		}
	},
],
}

export default card
