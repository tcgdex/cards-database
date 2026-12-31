import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Eelektrik",
		fr: "Lampéroie",
		es: "Eelektrik",
		'es-mx': "Eelektrik",
		de: "Zapplalek",
		it: "Eelektrik",
		pt: "Eelektrik"
	},

	evolveFrom: {
		en: "Tynamo",
		fr: "Anchwatt",
		es: "Tynamo",
		'es-mx': "Tynamo",
		de: "Zapplardin",
		it: "Tynamo",
		pt: "Tynamo",
	},

	illustrator: "Jerky",
	rarity: "Uncommon",
	category: "Pokemon",
	dexId: [603],
	hp: 90,
	types: ["Lightning"],
	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			en: "Dynamotor",
			fr: "Dynamoteur",
			es: "Dinamotor",
			'es-mx': "Dinamotor",
			de: "Dynamotor",
			it: "Dinamotore",
			pt: "Dinamotor"
		},

		effect: {
			en: "Once during your turn, you may attach a Basic {L} Energy card from your discard pile to 1 of your Benched Pokémon.",
			fr: "Une fois pendant votre tour, vous pouvez attacher une carte Énergie {L} de base de votre pile de défausse à l’un de vos Pokémon de Banc.",
			es: "Una vez durante tu turno, puedes unir 1 carta de Energía {L} Básica de tu pila de descartes a uno de tus Pokémon en Banca.",
			'es-mx': "Una vez durante tu turno, puedes unir 1 carta de Energía {L} Básica de tu pila de descartes a 1 de tus Pokémon en Banca.",
			de: "Einmal während deines Zuges kannst du 1 Basis-{L}-Energiekarte aus deinem Ablagestapel an 1 Pokémon auf deiner Bank anlegen.",
			it: "Una sola volta durante il tuo turno, puoi assegnare a uno dei tuoi Pokémon in panchina una carta Energia base {L} dalla tua pila degli scarti.",
			pt: "Uma vez durante o seu turno, você poderá ligar uma carta de Energia {L} Básica da sua pilha de descarte a 1 dos seus Pokémon no Banco."
		}
	}],

	attacks: [{
		cost: ["Lightning", "Lightning", "Colorless"],

		name: {
			en: "Electric Ball",
			fr: "Boule de Foudre",
			es: "Bola Eléctrica",
			'es-mx': "Bola Eléctrica",
			de: "Stromball",
			it: "Lamposfera",
			pt: "Bola de Eletricidade"
		},

		damage: 50
	}],

	weaknesses: [
		{
			type: "Fighting",
			value: "×2",
		},
	],
	retreat: 2,
	regulationMark: "I",

	description: {
		en: "They coil around foes and shock them with electricity-generating organs that seem simply to be circular patterns.",
		fr: "Ses taches rondes émettent de l'électricité. Il s'enroule autour de ses proies et les électrocute.",
		de: "Die rund gemaserten Flächen erzeugen Strom. Es schlingt sich um den Gegner, presst sie gegen ihn und aktiviert sie."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869671,
			tcgplayer: 675872,
			cardtrader: 370698
		}
	},
	{
		type: "reverse",
		foil: "quickball",
		thirdParty: {
			cardmarket: 870232,
			tcgplayer: 676900,
			cardtrader: 370990
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870231,
			tcgplayer: 677040,
			cardtrader: 371131
		}
	},
],
}

export default card
