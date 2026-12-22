import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	description: {
		en: "This Pokémon brings victory. It is said that Trainers with Victini always win, regardless of the type of encounter.",
		fr: "Un Pokémon qui amène la victoire. On dit que les Dresseurs qui le possèdent peuvent gagner n'importe quel combat."
	},

	name: {
		en: "Victini",
		fr: "Victini",
		de: "Victini",
		es: "Victini",
		it: "Victini",
		'es-mx': "Victini",
		pt: "Victini"
	},

	illustrator: "Jiro Sasumo",
	rarity: "Common",
	category: "Pokemon",
	dexId: [494],
	hp: 80,
	types: ["Fire"],
	stage: "Basic",

	attacks: [{
		name: {
			en: "Call for Family",
			fr: "Appel à la Famille",
			de: "Familienruf",
			es: "Llamar a la Familia",
			it: "Cerca Famiglia",
			'es-mx': "Llamar a la Familia",
			pt: "Chamar a Família"
		},

		effect: {
			en: "Search your deck for up to 2 Basic Pokémon and put them onto your Bench. Then, shuffle your deck.",
			fr: "Cherchez dans votre deck jusqu'à 2 Pokémon de base, puis placez-les sur votre Banc. Mélangez ensuite votre deck.",
			de: "Durchsuche dein Deck nach bis zu 2 Basis-Pokémon und lege sie auf deine Bank. Mische anschließend dein Deck.",
			es: "Busca en tu baraja hasta 2 Pokémon Básicos y ponlos en tu Banca. Después, baraja las cartas de tu baraja.",
			it: "Cerca nel tuo mazzo fino a due Pokémon Base e mettili nella tua panchina. Poi rimischia il tuo mazzo.",
			'es-mx': "Busca en tu mazo hasta 2 Pokémon Básicos y ponlos en tu Banca. Después, baraja tu mazo.",
			pt: "Procure por até 2 Pokémon Básicos no seu baralho e coloque-os no seu Banco. Em seguida, embaralhe o seu baralho."
		},

		cost: ["Colorless"]
	}, {
		name: {
			en: "V-Flame",
			fr: "V-Flamme",
			de: "V-Flamme",
			es: "Llama V",
			it: "Fiamma V",
			'es-mx': "Llama V",
			pt: "Chama V"
		},

		damage: 50,
		cost: ["Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "J",
	variants: [
		{
			type: "normal",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907619,
				tcgplayer: 696830,
				cardtrader: 406674
			}
		}
	],
}

export default card
