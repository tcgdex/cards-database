import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Cynthia's Gabite",
		fr: "Carmache de Cynthia",
		es: "Gabite de Cintia",
		'es-mx': "Gabite de Cynthia",
		de: "Cynthias Knarksel",
		it: "Gabite di Camilla",
		pt: "Gabite da Cíntia"
	},

	evolveFrom: {
		en: "Cynthia's Gible",
		fr: "Griknot de Cynthia",
		es: "Gible de Cintia",
		'es-mx': "Gible de Cynthia",
		de: "Cynthias Kaumalat",
		it: "Gible di Camilla",
		pt: "Gible da Cíntia",
	},

	illustrator: "Taira Akitsu",
	rarity: "Uncommon",
	category: "Pokemon",
	dexId: [444],
	hp: 100,
	types: ["Fighting"],
	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			en: "Champion's Call",
			fr: "Appel de la Maîtresse",
			es: "Llamada de Campeones",
			'es-mx': "Llamado de Campeones",
			de: "Ruf des Champs",
			it: "Richiamo della Campionessa",
			pt: "Chamado de Campeão"
		},

		effect: {
			en: "Once during your turn, you may search your deck for a Cynthia's Pokémon, reveal it, and put it into your hand. Then, shuffle your deck.",
			fr: "Une fois pendant votre tour, vous pouvez chercher dans votre deck un Pokémon de Cynthia, le montrer, puis l'ajouter à votre main. Mélangez ensuite votre deck.",
			es: "Una vez durante tu turno, puedes buscar en tu baraja 1 Pokémon de Cintia, enseñarlo y ponerlo en tu mano. Después, baraja las cartas de tu baraja.",
			'es-mx': "Una vez durante tu turno, puedes buscar en tu mazo 1 Pokémon de Cynthia, mostrarlo y ponerlo en tu mano. Después, baraja las cartas de tu mazo.",
			de: "Einmal während deines Zuges kannst du dein Deck nach 1 Cynthias Pokémon durchsuchen, es deinem Gegner zeigen und auf deine Hand nehmen. Mische anschließend dein Deck.",
			it: "Una sola volta durante il tuo turno, puoi cercare nel tuo mazzo un Pokémon di Camilla, mostrarlo e aggiungerlo alle carte che hai in mano. Poi rimischia le carte del tuo mazzo.",
			pt: "Uma vez durante o seu turno, você poderá procurar por um Pokémon da Cíntia no seu baralho, revelá-lo e colocá-lo na sua mão. Em seguida, embaralhe o seu baralho."
		}
	}],

	attacks: [{
		cost: ["Fighting"],

		name: {
			en: "Dragonslice",
			fr: "Draco-Tranche",
			es: "Tajo Dragón",
			'es-mx': "Corte Dracónico",
			de: "Drachenschnetzler",
			it: "Dragotrancia",
			pt: "Talhada do Dragão"
		},

		damage: 40
	}],

	weaknesses: [
		{
			type: "Grass",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "I",

	description: {
		en: "In rare cases, it molts and sheds its scales. Medicine containing its scales as an ingredient will make a weary body feel invigorated.",
		fr: "Lorsqu'il mue, il perd parfois ses écailles. Les remèdes concoctés à partir de celles-ci sont de puissants toniques.",
		de: "Ab und zu häutet es sich und verliert Schuppen. Medizin, die solche Schuppen enthält, macht müde Körper munter."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869721,
			tcgplayer: 675922,
			cardtrader: 370748
		}
	},
	{
		type: "reverse",
		foil: "pokeball",
		thirdParty: {
			cardmarket: 870314,
			tcgplayer: 676941,
			cardtrader: 371032
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870313,
			tcgplayer: 677081,
			cardtrader: 371173
		}
	},
],
}

export default card
