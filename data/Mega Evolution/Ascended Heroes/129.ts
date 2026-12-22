import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Mightyena",
		fr: "Grahyèna",
		es: "Mightyena",
		'es-mx': "Mightyena",
		de: "Magnayen",
		it: "Mightyena",
		pt: "Mightyena"
	},

	evolveFrom: {
		en: "Poochyena",
		fr: "Medhyèna",
		es: "Poochyena",
		'es-mx': "Poochyena",
		de: "Fiffyen",
		it: "Poochyena",
		pt: "Poochyena",
	},

	illustrator: "akagi",
	rarity: "Uncommon",
	category: "Pokemon",
	dexId: [262],
	hp: 120,
	types: ["Darkness"],
	stage: "Stage1",

	attacks: [{
		cost: ["Darkness", "Colorless"],

		name: {
			en: "Kick Away",
			fr: "Coud'Pied Éjecteur",
			es: "Patadón",
			'es-mx': "Patadón",
			de: "Wegkicken",
			it: "Calciavia",
			pt: "Chutar para Longe"
		},

		effect: {
			en: "Switch out your opponent's Active Pokémon to the Bench. (Your opponent chooses the new Active Pokémon.)",
			fr: "Envoyez le Pokémon Actif de l'adversaire sur le Banc. (Votre adversaire choisit le nouveau Pokémon Actif.)",
			es: "Mueve el Pokémon Activo de tu rival a la Banca. (Tu rival elige el nuevo Pokémon Activo).",
			'es-mx': "Mueve el Pokémon Activo de tu rival a la Banca. (Tu rival elige el nuevo Pokémon Activo).",
			de: "Wechsle das Aktive Pokémon deines Gegners auf seine Bank aus. (Dein Gegner wählt das neue Aktive Pokémon.)",
			it: "Sposta il Pokémon attivo del tuo avversario nella sua panchina. Il tuo avversario sceglie il nuovo Pokémon attivo.",
			pt: "Mande o Pokémon Ativo do seu oponente para o Banco. (O seu oponente escolhe o novo Pokémon Ativo.)"
		},

		damage: 50
	}, {
		cost: ["Darkness", "Darkness", "Colorless"],

		name: {
			en: "Sharp Fang",
			fr: "Croc Aiguisé",
			es: "Colmillo Afilado",
			'es-mx': "Colmillo Afilado",
			de: "Scharfe Fänge",
			it: "Zannaffilata",
			pt: "Presa Afiada"
		},

		damage: 130
	}],

	weaknesses: [
		{
			type: "Grass",
			value: "×2",
		},
	],
	retreat: 2,
	regulationMark: "H",

	description: {
		en: "It will always obey the commands of a skilled Trainer. Its behavior arises from its living in packs in ancient times.",
		fr: "Il obéit toujours aux ordres de son Dresseur si celui-ci est très doué. Son comportement vient de l'époque reculée où il vivait en meute.",
		de: "Es wird stets die Befehle eines begabten Trainers befolgen. Dieses Verhalten geht darauf zurück, dass es früher im Rudel lebte."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869740,
			tcgplayer: 675941,
			cardtrader: 370767
		}
	},
	{
		type: "reverse",
		foil: "duskball",
		thirdParty: {
			cardmarket: 870340,
			tcgplayer: 676954,
			cardtrader: 371045
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870339,
			tcgplayer: 677094,
			cardtrader: 371186
		}
	},
],
}

export default card
