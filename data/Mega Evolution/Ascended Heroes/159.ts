import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Drakloak",
		fr: "Dispareptil",
		es: "Drakloak",
		'es-mx': "Drakloak",
		de: "Phandra",
		it: "Drakloak",
		pt: "Drakloak"
	},

	evolveFrom: {
		en: "Dreepy",
		fr: "Fantyrm",
		es: "Dreepy",
		'es-mx': "Dreepy",
		de: "Grolldra",
		it: "Dreepy",
		pt: "Dreepy",
	},

	illustrator: "cochi8i",
	rarity: "Common",
	category: "Pokemon",
	dexId: [886],
	hp: 90,
	types: ["Dragon"],
	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			en: "Recon Directive",
			fr: "Ordre de Reconnaissance",
			es: "Orden de Búsqueda",
			'es-mx': "Orden de Búsqueda",
			de: "Erkundungsbefehl",
			it: "Ordine di Ricognizione",
			pt: "Ordem de Reconhecimento"
		},

		effect: {
			en: "Once during your turn, you may look at the top 2 cards of your deck and put 1 of them into your hand. Put the other card on the bottom of your deck.",
			fr: "Une fois pendant votre tour, vous pouvez regarder les 2 cartes du dessus de votre deck, puis ajouter l'une d'elles à votre main. Placez l'autre carte en dessous de votre deck.",
			es: "Una vez durante tu turno, puedes mirar las 2 primeras cartas de tu baraja y poner 1 de ellas en tu mano. Pon la otra carta en la parte inferior de tu baraja.",
			'es-mx': "Una vez durante tu turno, puedes mirar las primeras 2 cartas de tu mazo y poner 1 de ellas en tu mano. Pon la otra carta en la parte inferior de tu mazo.",
			de: "Einmal während deines Zuges kannst du dir die obersten 2 Karten deines Decks anschauen und 1 von ihnen auf deine Hand nehmen. Lege die andere Karte unter dein Deck.",
			it: "Una sola volta durante il tuo turno, puoi guardare le prime due carte del tuo mazzo e aggiungerne una alle carte che hai in mano. Metti l'altra carta in fondo al tuo mazzo.",
			pt: "Uma vez durante o seu turno, você poderá olhar as 2 cartas de cima do seu baralho e colocar 1 delas na sua mão. Coloque a outra carta como a carta de baixo do seu baralho."
		}
	}],

	attacks: [{
		cost: ["Fire", "Psychic"],

		name: {
			en: "Dragon Headbutt",
			fr: "Dracoud'Boule",
			es: "Cabezazo Dragón",
			'es-mx': "Cabezazo Dragón",
			de: "Drachen-Kopfnuss",
			it: "Dragozuccata",
			pt: "Cabeçada do Dragão"
		},

		damage: 70
	}],

	retreat: 1,
	regulationMark: "H",

	description: {
		en: "This Pokémon stores up energy in its lungs, then shoots it out. It takes care of Dreepy and battles alongside them until they’re all grown up.",
		fr: "Il accumule de l'énergie dans ses poumons puis l'expulse. Il prend soin de son Fantyrm et se bat à ses côtés jusqu'à ce qu'il grandisse.",
		de: "In der Lunge sammelt es Energie, die es dann abschießt. Es kümmert sich so lange um Grolldra, bis dieses ausgewachsen ist."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869770,
			tcgplayer: 675971,
			cardtrader: 370797
		}
	},
	{
		type: "reverse",
		foil: "quickball",
		thirdParty: {
			cardmarket: 870386,
			tcgplayer: 676977,
			cardtrader: 371068
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870385,
			tcgplayer: 677117,
			cardtrader: 371209
		}
	},
],
}

export default card
