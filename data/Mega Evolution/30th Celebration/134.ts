import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	description: {
		en: "The jolts of electricity it launches by violently strumming the protrusions on its chest easily exceed 15,000 volts.",
		fr: "Les décharges électriques qu'il envoie lorsqu'il gratte furieusement les excroissances sur son torse dépassent sans problème les 15 000 volts."
	},

	name: {
		en: "Toxtricity",
		fr: "Salarsen",
		de: "Riffex",
		es: "Toxtricity",
		it: "Toxtricity",
		'es-mx': "Toxtricity",
		pt: "Toxtricity"
	},

	illustrator: "Kazumasa Yasukuni",
	rarity: "Illustration rare",
	category: "Pokemon",
	dexId: [849],
	hp: 140,
	types: ["Lightning"],
	stage: "Stage1",

	attacks: [{
		name: {
			en: "Light Punch",
			fr: "Poing Léger",
			de: "Leichter Hieb",
			es: "Puño Ligero",
			it: "Pugnetto",
			'es-mx': "Puño Ligero",
			pt: "Soco de Luz"
		},

		damage: 40,
		cost: ["Lightning"]
	}, {
		name: {
			en: "Thunderous Bolt",
			fr: "Éclair du Tonnerre",
			de: "Donnernder Einschlag",
			es: "Rayo Atronador",
			it: "Fulmine Tonante",
			'es-mx': "Rayo Atronador",
			pt: "Raio Estrondoso"
		},

		effect: {
			en: "During your next turn, this Pokémon can't use attacks.",
			fr: "Pendant votre prochain tour, ce Pokémon ne peut pas utiliser d'attaques.",
			de: "Während deines nächsten Zuges kann dieses Pokémon keine Attacken einsetzen.",
			es: "Durante tu próximo turno, este Pokémon no puede usar ataques.",
			it: "Durante il tuo prossimo turno, questo Pokémon non può usare attacchi.",
			'es-mx': "Durante tu próximo turno, este Pokémon no puede usar ataques.",
			pt: "Durante o seu próximo turno, este Pokémon não poderá usar ataques."
		},

		damage: 150,
		cost: ["Lightning", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "J",
	evolveFrom: {
		en: "Toxel",
		de: "Toxel",
		fr: "Toxizap",
		it: "Toxel",
		es: "Toxel",
		pt: "Toxel"
	},
	variants: [
		{
			type: "holo",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907742,
				tcgplayer: 716222,
				cardtrader: 406795
			}
		}
	],
}

export default card
