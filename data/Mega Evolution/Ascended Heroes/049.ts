import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "N's Vanillite",
		fr: "Sorbébé de N",
		es: "Vanillite de N",
		'es-mx': "Vanillite de N",
		de: "Ns Gelatini",
		it: "Vanillite di N",
		pt: "Vanillite do N"
	},

	illustrator: "yuu",
	rarity: "Common",
	category: "Pokemon",
	dexId: [582],
	hp: 60,
	types: ["Water"],
	stage: "Basic",

	attacks: [{
		cost: ["Colorless"],

		name: {
			en: "Call for Family",
			fr: "Appel à la Famille",
			es: "Llamar a la Familia",
			'es-mx': "Llamar a la Familia",
			de: "Familienruf",
			it: "Cerca Famiglia",
			pt: "Chamar a Família"
		},

		effect: {
			en: "Search your deck for up to 2 Basic Pokémon and put them onto your Bench. Then, shuffle your deck.",
			fr: "Cherchez dans votre deck jusqu'à 2 Pokémon de base, puis placez-les sur votre Banc. Mélangez ensuite votre deck.",
			es: "Busca en tu baraja hasta 2 Pokémon Básicos y ponlos en tu Banca. Después, baraja las cartas de tu baraja.",
			'es-mx': "Busca en tu mazo hasta 2 Pokémon Básicos y ponlos en tu Banca. Después, baraja tu mazo.",
			de: "Durchsuche dein Deck nach bis zu 2 Basis-Pokémon und lege sie auf deine Bank. Mische anschließend dein Deck.",
			it: "Cerca nel tuo mazzo fino a due Pokémon Base e mettili nella tua panchina. Poi rimischia il tuo mazzo.",
			pt: "Procure por até 2 Pokémon Básicos no seu baralho e coloque-os no seu Banco. Em seguida, embaralhe o seu baralho."
		}
	}, {
		cost: ["Water", "Colorless"],

		name: {
			en: "Icy Snow",
			fr: "Verglas",
			es: "Nieve Helada",
			'es-mx': "Nieve Helada",
			de: "Eisiger Schnee",
			it: "Geloneve",
			pt: "Neve Congelada"
		},

		damage: 20
	}],

	weaknesses: [
		{
			type: "Metal",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "I",

	description: {
		en: "The temperature of their breath is -58 degrees Fahrenheit. They create snow crystals and make snow fall in the areas around them.",
		fr: "Ce Pokémon fait tomber la neige autour de lui en créant des cristaux de glace. La température de son souffle descend à -50 °C.",
		de: "Die Temperatur seines Odems liegt bei −50 °C. Es erzeugt Eiskristalle und lässt es in seiner Umgebung schneien."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869660,
			tcgplayer: 675861,
			cardtrader: 370687
		}
	},
	{
		type: "reverse",
		foil: "pokeball",
		thirdParty: {
			cardmarket: 870214,
			tcgplayer: 676891,
			cardtrader: 370981
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870213,
			tcgplayer: 677031,
			cardtrader: 371122
		}
	},
],
}

export default card