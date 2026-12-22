import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Terapagos",
		fr: "Terapagos",
		es: "Terapagos",
		'es-mx': "Terapagos",
		de: "Terapagos",
		it: "Terapagos",
		pt: "Terapagos"
	},

	illustrator: "GIDORA",
	rarity: "Rare",
	category: "Pokemon",
	dexId: [1024],
	hp: 120,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [{
		cost: ["Colorless"],

		name: {
			en: "Prism Charge",
			fr: "Charge Prisme",
			es: "Carga Prisma",
			'es-mx': "Carga Prisma",
			de: "Prismaladung",
			it: "Carica Prisma",
			pt: "Carga Prisma"
		},

		effect: {
			en: "Search your deck for up to 3 Basic Energy cards of different types and attach them to your Tera Pokémon in any way you like. Then, shuffle your deck.",
			fr: "Cherchez dans votre deck jusqu'à 3 cartes Énergie de base de types différents, puis attachez-les à vos Pokémon Téracristal comme il vous plaît. Mélangez ensuite votre deck.",
			es: "Busca en tu baraja hasta 3 cartas de Energía Básica de diferentes tipos y únelas a tus Pokémon Teracristal de la manera que desees. Después, baraja las cartas de tu baraja.",
			'es-mx': "Busca en tu mazo hasta 3 cartas de Energía Básica de diferentes tipos y únelas a tus Pokémon Teracristal de la manera que quieras. Después, baraja tu mazo.",
			de: "Durchsuche dein Deck nach bis zu 3 Basis-Energiekarten verschiedenen Typs und lege sie beliebig an deine Terakristall-Pokémon an. Mische anschließend dein Deck.",
			it: "Cerca nel tuo mazzo fino a tre carte Energia base di tipo diverso e assegnale ai tuoi Pokémon Teracristal nel modo che preferisci. Poi rimischia le carte del tuo mazzo.",
			pt: "Procure por até 3 cartas de Energia Básica de tipos diferentes no seu baralho e ligue-as aos seus Pokémon Tera como desejar. Em seguida, embaralhe o seu baralho."
		}
	}, {
		cost: ["Colorless", "Colorless", "Colorless"],

		name: {
			en: "Hard Tackle",
			fr: "Tacle Violent",
			es: "Bloqueo Contundente",
			'es-mx': "Tacleada Sólida",
			de: "Harter Tackle",
			it: "Azione Dura",
			pt: "Investida Resistente"
		},

		damage: 100
	}],

	weaknesses: [
		{
			type: "Fighting",
			value: "×2",
		},
	],
	retreat: 2,
	regulationMark: "H",

	description: {
		en: "The shell is made of crystallized Terastal energy. When struck by a move, this shell absorbs the move’s energy and transfers it to Terapagos.",
		fr: "Il vivait à Paldea en des temps reculés. On le croyait disparu, emporté par un bouleversement tectonique.",
		de: "Wird sein Terakristall-Panzer von einer gegnerischen Attacke getroffen, absorbiert es deren Energie und macht sie sich zu eigen."
	},

	variants: [
	{
		type: "holo",
		thirdParty: {
			cardmarket: 869789,
			tcgplayer: 675990,
			cardtrader: 370816
		}
	},
	{
		type: "reverse",
		foil: "loveball",
		thirdParty: {
			cardmarket: 870414,
			tcgplayer: 676991,
			cardtrader: 371082
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870413,
			tcgplayer: 677131,
			cardtrader: 371223
		}
	},
],
}

export default card
