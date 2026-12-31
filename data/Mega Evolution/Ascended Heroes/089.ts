import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Mega Gardevoir ex",
		fr: "Méga-Gardevoir-ex",
		es: "Mega-Gardevoir ex",
		'es-mx': "Mega-Gardevoir ex",
		de: "Mega-Guardevoir-ex",
		it: "Mega Gardevoir-ex",
		pt: "Mega Gardevoir ex"
	},

	evolveFrom: {
		en: "Kirlia",
		fr: "Kirlia",
		es: "Kirlia",
		'es-mx': "Kirlia",
		de: "Kirlia",
		it: "Kirlia",
		pt: "Kirlia",
	},

	suffix: "ex",
	illustrator: "takuyoa",
	rarity: "Double rare",
	category: "Pokemon",
	dexId: [282],
	hp: 360,
	types: ["Psychic"],
	stage: "MEGA",

	attacks: [{
		cost: ["Psychic"],

		name: {
			en: "Overflowing Wishes",
			fr: "Vœux Débordants",
			es: "Deseos Desbordantes",
			'es-mx': "Deseos Abundantes",
			de: "Überquellende Wünsche",
			it: "Desideri Straripanti",
			pt: "Desejos Transbordantes"
		},

		effect: {
			en: "For each of your Benched Pokémon, search your deck for a Basic {P} Energy card and attach it to that Pokémon. Then, shuffle your deck.",
			fr: "Pour chacun de vos Pokémon de Banc, cherchez dans votre deck une carte Énergie {P} de base, puis attachez-la à ce Pokémon-là. Mélangez ensuite votre deck.",
			es: "Para cada uno de tus Pokémon en Banca, busca en tu baraja 1 carta de Energía {P} Básica y únela a ese Pokémon. Después, baraja las cartas de tu baraja.",
			'es-mx': "Por cada uno de tus Pokémon en Banca, busca en tu mazo 1 carta de Energía {P} Básica y únela a ese Pokémon. Después, baraja tu mazo.",
			de: "Durchsuche für jedes Pokémon auf deiner Bank dein Deck nach 1 Basis-{P}-Energiekarte und lege sie an jenes Pokémon an. Mische anschließend dein Deck.",
			it: "Cerca nel tuo mazzo una carta Energia base {P} per ciascuno dei Pokémon nella tua panchina e assegnala a quel Pokémon. Poi rimischia il tuo mazzo.",
			pt: "Para cada um dos seus Pokémon no Banco, procure por uma carta de Energia {P} Básica no seu baralho e ligue-a àquele Pokémon. Em seguida, embaralhe o seu baralho."
		}
	}, {
		cost: ["Psychic"],

		name: {
			en: "Mega Symphonia",
			fr: "Méga Symphonie",
			es: "Megasinfonía",
			'es-mx': "Megasinfonía",
			de: "Mega-Symphonia",
			it: "Megasinfonia",
			pt: "Megassinfonia"
		},

		effect: {
			en: "This attack does 50 damage for each {P} Energy attached to all of your Pokémon.",
			fr: "Cette attaque inflige 50 dégâts pour chaque Énergie {P} attachée à tous vos Pokémon.",
			es: "Este ataque hace 50 puntos de daño por cada Energía {P} unida a cada uno de tus Pokémon.",
			'es-mx': "Este ataque hace 50 puntos de daño por cada Energía {P} unida a cada uno de tus Pokémon.",
			de: "Diese Attacke fügt für jede an alle deine Pokémon angelegte {P}-Energie 50 Schadenspunkte zu.",
			it: "Questo attacco infligge 50 danni per ogni Energia {P} assegnata ai tuoi Pokémon.",
			pt: "Este ataque causa 50 pontos de dano para cada Energia {P} ligada a todos os seus Pokémon."
		},

		damage: "50×"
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
	retreat: 2,
	regulationMark: "I",

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 869700,
				tcgplayer: 675901,
				cardtrader: 370727
			}
		}
	],
}

export default card
