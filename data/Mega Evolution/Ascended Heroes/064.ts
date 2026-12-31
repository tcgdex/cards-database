import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Heliolisk",
		fr: "Iguolta",
		es: "Heliolisk",
		'es-mx': "Heliolisk",
		de: "Elezard",
		it: "Heliolisk",
		pt: "Heliolisk"
	},

	evolveFrom: {
		en: "Helioptile",
		fr: "Galvaran",
		es: "Helioptile",
		'es-mx': "Helioptile",
		de: "Eguana",
		it: "Helioptile",
		pt: "Helioptile",
	},

	illustrator: "svlt",
	rarity: "Uncommon",
	category: "Pokemon",
	dexId: [695],
	hp: 120,
	types: ["Lightning"],
	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			en: "Frilled Generator",
			fr: "Générateur Collerette",
			es: "Generador Expuesto",
			'es-mx': "Generador Plegado",
			de: "Generatorkragen",
			it: "Collargeneratore",
			pt: "Gerador Babado"
		},

		effect: {
			en: "Once during your turn, if you played Canari from your hand this turn, you may use this Ability. Search your deck for up to 2 Basic {L} Energy cards and attach them to this Pokémon. Then, shuffle your deck.",
			fr: "Une fois pendant votre tour, si vous avez joué Narica de votre main pendant ce tour, vous pouvez utiliser ce talent. Cherchez dans votre deck jusqu’à 2 cartes Énergie {L} de base, puis attachez-les à ce Pokémon. Mélangez ensuite votre deck.",
			es: "Una vez durante tu turno, si has jugado Naria de tu mano en este turno, puedes usar esta habilidad. Busca en tu baraja hasta 2 cartas de Energía {L} Básica y únelas a este Pokémon. Después, baraja las cartas de tu baraja.",
			'es-mx': "Una vez durante tu turno, si jugaste Naria de tu mano en este turno, puedes usar esta Habilidad. Busca en tu mazo hasta 2 cartas de Energía {L} Básica y únelas a este Pokémon. Después, baraja tu mazo.",
			de: "Einmal während deines Zuges, wenn du Canary während dieses Zuges aus deiner Hand gespielt hast, kannst du diese Fähigkeit einsetzen. Durchsuche dein Deck nach bis zu 2 Basis-{L}-Energiekarten und lege sie an dieses Pokémon an. Mische anschließend dein Deck.",
			it: "Una sola volta durante il tuo turno, se hai giocato Canary dalla tua mano durante questo turno, puoi usare questa abilità. Cerca nel tuo mazzo fino a due carte Energia base {L} e assegnale a questo Pokémon. Poi rimischia il tuo mazzo.",
			pt: "Uma vez durante o seu turno, se você jogou Canari da sua mão neste turno, você poderá usar esta Habilidade. Procure por até 2 cartas de Energia {L} Básica no seu baralho e ligue-as a este Pokémon. Em seguida, embaralhe o seu baralho."
		}
	}],

	attacks: [{
		cost: ["Lightning", "Colorless", "Colorless"],

		name: {
			en: "Powerful Bolt",
			fr: "Éclair Massif",
			es: "Rayo Potente",
			'es-mx': "Rayo Poderoso",
			de: "Starker Blitz",
			it: "Fulmine Potente",
			pt: "Centelha Suprema"
		},

		effect: {
			en: "Flip a coin for each Energy attached to this Pokémon. This attack does 70 damage for each heads.",
			fr: "Lancez une pièce pour chaque Énergie attachée à ce Pokémon. Cette attaque inflige 70 dégâts pour chaque côté face.",
			es: "Lanza 1 moneda por cada Energía unida a este Pokémon. Este ataque hace 70 puntos de daño por cada cara.",
			'es-mx': "Lanza 1 moneda por cada Energía unida a este Pokémon. Este ataque hace 70 puntos de daño por cada cara.",
			de: "Wirf 1 Münze für jede an dieses Pokémon angelegte Energie. Diese Attacke fügt 70 Schadenspunkte pro Kopf zu.",
			it: "Lancia una moneta per ogni Energia assegnata a questo Pokémon. Questo attacco infligge 70 danni ogni volta che esce testa.",
			pt: "Jogue uma moeda para cada Energia ligada a este Pokémon. Este ataque causa 70 pontos de dano para cada cara."
		},

		damage: "70×"
	}],

	weaknesses: [
		{
			type: "Fighting",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "I",

	description: {
		en: "They flare their frills and generate energy. A single Heliolisk can generate sufficient electricity to power a skyscraper.",
		fr: "L'électricité que produit un seul Iguolta en déployant sa collerette suffit à alimenter un immeuble entier.",
		de: "Es stellt seinen Kragen auf und erzeugt so Strom. Ein einzelnes Elezard generiert genug Elektrizität, um einen ganzen Wolkenkratzer zu versorgen."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869675,
			tcgplayer: 675876,
			cardtrader: 370702
		}
	},
	{
		type: "reverse",
		foil: "quickball",
		thirdParty: {
			cardmarket: 870238,
			tcgplayer: 676903,
			cardtrader: 370993
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870237,
			tcgplayer: 677043,
			cardtrader: 371134
		}
	},
],
}

export default card
