import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Croconaw",
		fr: "Crocrodil",
		es: "Croconaw",
		'es-mx': "Croconaw",
		de: "Tyracroc",
		it: "Croconaw",
		pt: "Croconaw"
	},

	evolveFrom: {
		en: "Totodile",
		fr: "Kaiminus",
		es: "Totodile",
		'es-mx': "Totodile",
		de: "Karnimani",
		it: "Totodile",
		pt: "Totodile",
	},

	illustrator: "Felicia Chen",
	rarity: "Uncommon",
	category: "Pokemon",
	dexId: [159],
	hp: 100,
	types: ["Water"],
	stage: "Stage1",

	attacks: [{
		cost: ["Water", "Water"],

		name: {
			en: "Crunch",
			fr: "Mâchouille",
			es: "Triturar",
			'es-mx': "Triturar",
			de: "Knirscher",
			it: "Sgranocchio",
			pt: "Mastigada"
		},

		effect: {
			en: "Flip a coin. If heads, discard an Energy from your opponent's Active Pokémon.",
			fr: "Lancez une pièce. Si c'est face, défaussez une Énergie du Pokémon Actif de votre adversaire.",
			es: "Lanza 1 moneda. Si sale cara, descarta 1 Energía del Pokémon Activo de tu rival.",
			'es-mx': "Lanza 1 moneda. Si sale cara, descarta 1 Energía del Pokémon Activo de tu rival.",
			de: "Wirf 1 Münze. Lege bei Kopf 1 Energie vom Aktiven Pokémon deines Gegners auf seinen Ablagestapel.",
			it: "Lancia una moneta. Se esce testa, scarta un'Energia dal Pokémon attivo del tuo avversario.",
			pt: "Jogue uma moeda. Se sair cara, descarte uma Energia do Pokémon Ativo do seu oponente."
		},

		damage: 50
	}],

	weaknesses: [
		{
			type: "Lightning",
			value: "×2",
		},
	],
	retreat: 2,
	regulationMark: "J",

	description: {
		en: "If it loses a fang, a new one grows back in its place. There are always 48 fangs lining its mouth.",
		fr: "Quand il perd un croc, un autre repousse aussitôt. Sa mâchoire en comporte donc 48 en permanence.",
		de: "Verliert es einen seiner Zähne, wächst prompt ein neuer nach. Es hat immer 48 Zähne in seinem Maul."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869653,
			tcgplayer: 675854,
			cardtrader: 370680
		}
	},
	{
		type: "reverse",
		foil: "friendball",
		thirdParty: {
			cardmarket: 870206,
			tcgplayer: 676887,
			cardtrader: 370977
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870205,
			tcgplayer: 677027,
			cardtrader: 371118
		}
	},
],
}

export default card
