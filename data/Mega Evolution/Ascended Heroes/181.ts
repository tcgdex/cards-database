import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Air Balloon",
		fr: "Ballon",
		es: "Globo Helio",
		'es-mx': "Globo con Helio",
		de: "Luftballon",
		it: "Palloncino",
		pt: "Balão de Ar"
	},

	illustrator: "Studio Bora Inc.",
	rarity: "Uncommon",
	category: "Trainer",

	effect: {
		en: "The Retreat Cost of the Pokémon this card is attached to is ColorlessColorless less.",
		fr: "Le Coût de Retraite du Pokémon auquel cette carte est attachée est diminué de ColorlessColorless.",
		es: "El Coste de Retirada del Pokémon al que esté unida esta carta es de ColorlessColorless menos.",
		'es-mx': "El Costo de Retirada del Pokémon al que esté unida esta carta es de {C}{C} menos.",
		de: "Die Rückzugskosten des Pokémon, an das diese Karte angelegt ist, verringern sich um ColorlessColorless.",
		it: "Il costo di ritirata del Pokémon a cui è assegnata questa carta è ridotto di ColorlessColorless.",
		pt: "O Custo de Recuo do Pokémon ao qual esta carta está ligada é ColorlessColorless a menos."
	},

	trainerType: "Tool",
	regulationMark: "I",

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869792,
			tcgplayer: 675993,
			cardtrader: 370819
		}
	},
	{
		type: "reverse",
		thirdParty: {
			cardmarket: 869792,
			tcgplayer: 675993,
			cardtrader: 370819
		}
	},
],
}

export default card