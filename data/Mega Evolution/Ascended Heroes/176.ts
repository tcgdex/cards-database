import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Drampa",
		fr: "Draïeul",
		es: "Drampa",
		'es-mx': "Drampa",
		de: "Sen-Long",
		it: "Drampa",
		pt: "Drampa"
	},

	illustrator: "Scav",
	rarity: "Uncommon",
	category: "Pokemon",
	dexId: [780],
	hp: 130,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [{
		cost: ["Colorless", "Colorless"],

		name: {
			en: "Gentle Slap",
			fr: "Gifle Douce",
			es: "Bofetada Gentil",
			'es-mx': "Cachetadita",
			de: "Sanfter Hieb",
			it: "Schiaffetto",
			pt: "Tapinha"
		},

		damage: 50
	}, {
		cost: ["Colorless", "Colorless", "Colorless"],

		name: {
			en: "Dragon Strike",
			fr: "Frappe du Dragon",
			es: "Golpe Dragón",
			'es-mx': "Golpe Dracónico",
			de: "Drachenhieb",
			it: "Dragocolpo",
			pt: "Ataque de Dragão"
		},

		effect: {
			en: "During your next turn, this Pokémon can't use Dragon Strike.",
			fr: "Pendant votre prochain tour, ce Pokémon ne peut pas utiliser Frappe du Dragon.",
			es: "Durante tu próximo turno, este Pokémon no puede usar Golpe Dragón.",
			'es-mx': "Durante tu próximo turno, este Pokémon no puede usar Golpe Dracónico.",
			de: "Während deines nächsten Zuges kann dieses Pokémon Drachenhieb nicht einsetzen.",
			it: "Durante il tuo prossimo turno, questo Pokémon non può usare Dragocolpo.",
			pt: "Durante o seu próximo turno, este Pokémon não poderá usar Ataque de Dragão."
		},

		damage: 120
	}],

	weaknesses: [
		{
			type: "Fighting",
			value: "×2",
		},
	],
	retreat: 2,
	regulationMark: "J",

	description: {
		en: "It has a compassionate personality, but if it is angered, it completely destroys its surroundings with its intense breath.",
		fr: "C'est une bonne pâte de nature, mais si par malheur il s'énerve, il détruit tout ce qui l'entoure de son souffle puissant.",
		de: "Es hat ein freundliches Wesen, aber wenn es zur Weißglut gebracht wird, zerstört es mit einem heftigen Hauch die gesamte Umgebung."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869787,
			tcgplayer: 675988,
			cardtrader: 370814
		}
	},
	{
		type: "reverse",
		foil: "friendball",
		thirdParty: {
			cardmarket: 870410,
			tcgplayer: 676989,
			cardtrader: 371080
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870409,
			tcgplayer: 677129,
			cardtrader: 371221
		}
	},
],
}

export default card
