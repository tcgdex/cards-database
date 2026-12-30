import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Erika's Weepinbell",
		fr: "Boustiflor d'Erika",
		es: "Weepinbell de Erika",
		'es-mx': "Weepinbell de Erika",
		de: "Erikas Ultrigaria",
		it: "Weepinbell di Erika",
		pt: "Weepinbell da Érica"
	},

	evolveFrom: {
		en: "Erika's Bellsprout",
		fr: "Chétiflor d'Erika",
		es: "Bellsprout de Erika",
		'es-mx': "Bellsprout de Erika",
		de: "Erikas Knofensa",
		it: "Bellsprout di Erika",
		pt: "Bellsprout da Érica",
	},

	illustrator: "LINNE",
	rarity: "Uncommon",
	category: "Pokemon",
	dexId: [70],
	hp: 90,
	types: ["Grass"],
	stage: "Stage1",

	attacks: [{
		cost: ["Grass"],

		name: {
			en: "Melt",
			fr: "Dissolution",
			es: "Derretir",
			'es-mx': "Derretir",
			de: "Schmelzen",
			it: "Liquefazione",
			pt: "Derreter"
		},

		damage: 30
	}, {
		cost: ["Grass", "Colorless"],

		name: {
			en: "Leafy Cyclone",
			fr: "Cyclone Arboré",
			es: "Ciclón Hojarasca",
			'es-mx': "Ciclón Frondoso",
			de: "Blättergewirbel",
			it: "Fogliaturbine",
			pt: "Ciclone Folhoso"
		},

		effect: {
			en: "During your next turn, this Pokémon can't use attacks.",
			fr: "Pendant votre prochain tour, ce Pokémon ne peut pas utiliser d'attaques.",
			es: "Durante tu próximo turno, este Pokémon no puede usar ataques.",
			'es-mx': "Durante tu próximo turno, este Pokémon no puede usar ataques.",
			de: "Während deines nächsten Zuges kann dieses Pokémon keine Attacken einsetzen.",
			it: "Durante il tuo prossimo turno, questo Pokémon non può usare attacchi.",
			pt: "Durante o seu próximo turno, este Pokémon não poderá usar ataques."
		},

		damage: 70
	}],

	weaknesses: [
		{
			type: "Fire",
			value: "×2",
		},
	],
	retreat: 2,
	regulationMark: "J",

	description: {
		en: "It spits out Poison Powder to immobilize the enemy and then finishes it with a spray of Acid.",
		fr: "Il crache de la poudre toxique pour immobiliser sa proie, puis l'achève avec de l'acide.",
		de: "Dieses Pokémon spuckt Giftpuder, um den Gegner zu lähmen, bevor es ihn mit Säure erledigt."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 869616,
				tcgplayer: 675817,
				cardtrader: 370644
			}
		},
		{
			type: "reverse",
			foil: "pokeball",
			thirdParty: {
				cardmarket: 870142,
				tcgplayer: 676855,
				cardtrader: 370945
			}
		},
		{
			type: "reverse",
			foil: "energy",
			thirdParty: {
				cardmarket: 870141,
				tcgplayer: 676995,
				cardtrader: 371086
			}
		},
	],
}

export default card
