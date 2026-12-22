import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	description: {
		en: "When the horns on its head shine in seven colors, it is said to be sharing everlasting life.",
		fr: "On raconte que quand ses bois brillent de sept couleurs, cela signifie qu'il fait don de la vie éternelle."
	},

	name: {
		en: "Xerneas",
		fr: "Xerneas",
		de: "Xerneas",
		es: "Xerneas",
		it: "Xerneas",
		'es-mx': "Xerneas",
		pt: "Xerneas"
	},

	illustrator: "kodama",
	rarity: "Rare",
	category: "Pokemon",
	dexId: [716],
	hp: 120,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [{
		name: {
			en: "Geonavigation",
			fr: "Géonavigation",
			de: "Geonavigation",
			es: "Geonavegación",
			it: "Geonavigazione",
			'es-mx': "Geonavegación",
			pt: "Geonavegação"
		},

		effect: {
			en: "Search your deck for up to 2 Stadium cards, reveal them, and put them into your hand. Then, shuffle your deck.",
			fr: "Cherchez dans votre deck jusqu'à 2 cartes Stade, montrez-les, puis ajoutez-les à votre main. Mélangez ensuite votre deck.",
			de: "Durchsuche dein Deck nach bis zu 2 Stadionkarten, zeige sie deinem Gegner und nimm sie auf deine Hand. Mische anschließend dein Deck.",
			es: "Busca en tu baraja hasta 2 cartas de Estadio, enséñalas y ponlas en tu mano. Después, baraja las cartas de tu baraja.",
			it: "Cerca nel tuo mazzo fino a due carte Stadio, mostrale e aggiungile alle carte che hai in mano. Poi rimischia il tuo mazzo.",
			'es-mx': "Busca en tu mazo hasta 2 cartas de Estadio, muéstralas y ponlas en tu mano. Después, baraja tu mazo.",
			pt: "Procure por até 2 cartas de Estádio no seu baralho, revele-as e coloque-as na sua mão. Em seguida, embaralhe o seu baralho."
		},

		cost: ["Colorless"]
	}, {
		name: {
			en: "Aurora Horns",
			fr: "Cornes Boréales",
			de: "Aurorahörner",
			es: "Cuernos Aurora",
			it: "Corni dell'Aurora",
			'es-mx': "Cuernos Aurora",
			pt: "Chifres da Aurora"
		},

		damage: 100,
		cost: ["Psychic", "Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "J",
	variants: [
		{
			type: "normal",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907683,
				tcgplayer: 716472,
				cardtrader: 406737
			}
		}
	],
}

export default card
