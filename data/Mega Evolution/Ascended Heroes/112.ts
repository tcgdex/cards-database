import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Riolu",
		fr: "Riolu",
		es: "Riolu",
		'es-mx': "Riolu",
		de: "Riolu",
		it: "Riolu",
		pt: "Riolu"
	},

	illustrator: "hncl",
	rarity: "Common",
	category: "Pokemon",
	dexId: [447],
	hp: 80,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [{
		cost: ["Fighting"],

		name: {
			en: "Accelerating Stab",
			fr: "Poignard Accélérateur",
			es: "Puñalada Aceleradora",
			'es-mx': "Cuchillada Aceleradora",
			de: "Beschleunigter Stich",
			it: "Pugnalata Rapida",
			pt: "Estocada Aceleratória"
		},

		effect: {
			en: "During your next turn, this Pokémon can't use Accelerating Stab.",
			fr: "Pendant votre prochain tour, ce Pokémon ne peut pas utiliser Poignard Accélérateur.",
			es: "Durante tu próximo turno, este Pokémon no puede usar Puñalada Aceleradora.",
			'es-mx': "Durante tu próximo turno, este Pokémon no puede usar Cuchillada Aceleradora.",
			de: "Während deines nächsten Zuges kann dieses Pokémon Beschleunigter Stich nicht einsetzen.",
			it: "Durante il tuo prossimo turno, questo Pokémon non può usare Pugnalata Rapida.",
			pt: "Durante o seu próximo turno, este Pokémon não poderá usar Estocada Aceleratória."
		},

		damage: 30
	}],

	weaknesses: [
		{
			type: "Psychic",
			value: "×2",
		},
	],
	retreat: 2,
	regulationMark: "I",

	description: {
		en: "They communicate with one another using their auras. They are able to run all through the night.",
		fr: "Les Riolu communiquent entre eux à l'aide de leur aura. Ils sont capables de courir toute la nuit.",
		de: "Dieses Pokémon nutzt seine Aura, um mit seinen Artgenossen zu kommunizieren. Es kann eine ganze Nacht lang laufen."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869723,
			tcgplayer: 675924,
			cardtrader: 370750
		}
	},
	{
		type: "reverse",
		foil: "friendball",
		thirdParty: {
			cardmarket: 870316,
			tcgplayer: 676942,
			cardtrader: 371033
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870315,
			tcgplayer: 677082,
			cardtrader: 371174
		}
	},
],
}

export default card
