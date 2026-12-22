import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Iono's Kilowattrel",
		fr: "Fulgulairo de Mashynn",
		es: "Kilowattrel de e-Nigma",
		'es-mx': "Kilowattrel de e-Nigma",
		de: "Enigmaras Voltrean",
		it: "Kilowattrel di Kissara",
		pt: "Kilowattrel da Kissera"
	},

	evolveFrom: {
		en: "Iono's Wattrel",
		fr: "Zapétrel de Mashynn",
		es: "Wattrel de e-Nigma",
		'es-mx': "Wattrel de e-Nigma",
		de: "Enigmaras Voltrel",
		it: "Wattrel di Kissara",
		pt: "Wattrel da Kissera",
	},

	illustrator: "chibi",
	rarity: "Rare",
	category: "Pokemon",
	dexId: [941],
	hp: 120,
	types: ["Lightning"],
	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			en: "Flashing Draw",
			fr: "Pioche Flash",
			es: "Robo Súbito",
			'es-mx': "Robo Destellante",
			de: "Blitzschnelles Ziehen",
			it: "Pescalampo",
			pt: "Piscou, Comprou"
		},

		effect: {
			en: "You must discard a Basic {L} Energy from this Pokémon in order to use this Ability. Once during your turn, you may draw cards until you have 6 cards in your hand.",
			fr: "Vous devez défausser une Énergie {L} de base de ce Pokémon pour pouvoir utiliser ce talent. Une fois pendant votre tour, vous pouvez piocher des cartes jusqu’à en avoir 6 en main.",
			es: "Debes descartar 1 Energía {L} Básica de este Pokémon para poder usar esta habilidad. Una vez durante tu turno, puedes robar cartas hasta que tengas 6 cartas en tu mano.",
			'es-mx': "Debes descartar 1 Energía {L} Básica de este Pokémon para poder usar esta Habilidad. Una vez durante tu turno, puedes robar cartas hasta que tengas 6 cartas en tu mano.",
			de: "Du musst 1 Basis-{L}-Energie von diesem Pokémon auf deinen Ablagestapel legen, um diese Fähigkeit einzusetzen. Einmal während deines Zuges kannst du so lange Karten ziehen, bis du 6 Karten auf deiner Hand hast.",
			it: "Devi scartare un’Energia base {L} da questo Pokémon per usare questa abilità. Una sola volta durante il tuo turno, puoi pescare fino ad avere sei carte in mano.",
			pt: "Você deve descartar uma Energia {L} Básica deste Pokémon para usar esta Habilidade. Uma vez durante o seu turno, você poderá comprar cartas até ter 6 cartas na sua mão."
		}
	}],

	attacks: [{
		cost: ["Lightning", "Colorless", "Colorless"],

		name: {
			en: "Mach Bolt",
			fr: "Éclair Fulgurant",
			es: "Rayo Mach",
			'es-mx': "Superrayo",
			de: "Flotter Sprung",
			it: "Fulmine Mach",
			pt: "Raio Supersônico"
		},

		damage: 70
	}],

	weaknesses: [
		{
			type: "Lightning",
			value: "×2",
		},
	],
	resistances: [
		{
			type: "Fighting",
			value: "-30",
		},
	],
	retreat: 1,
	regulationMark: "I",

	description: {
		en: "Kilowattrel inflates its throat sac to amplify its electricity. By riding the wind, this Pokémon can fly over 430 miles in a day.",
		fr: "Lorsqu'il gonfle son sac gulaire, l'intensité du courant électrique qu'il produit augmente. Il peut parcourir 700 km par jour en planant.",
		de: "Dieses Pokémon verstärkt seine Elektrizität durch Aufblasen des Kehlsacks. Es nutzt den Wind, um innerhalb eines Tages 700 km weit zu fliegen."
	},

	variants: [
	{
		type: "holo",
		thirdParty: {
			cardmarket: 869683,
			tcgplayer: 675884,
			cardtrader: 370710
		}
	},
	{
		type: "reverse",
		foil: "pokeball",
		thirdParty: {
			cardmarket: 870250,
			tcgplayer: 676909,
			cardtrader: 370999
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870249,
			tcgplayer: 677049,
			cardtrader: 371140
		}
	},
],
}

export default card
