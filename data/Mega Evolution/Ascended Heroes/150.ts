import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Dratini",
		fr: "Minidraco",
		es: "Dratini",
		'es-mx': "Dratini",
		de: "Dratini",
		it: "Dratini",
		pt: "Dratini"
	},

	illustrator: "HYOGONOSUKE",
	rarity: "Common",
	category: "Pokemon",
	dexId: [147],
	hp: 80,
	types: ["Dragon"],
	stage: "Basic",

	attacks: [{
		cost: ["Water", "Lightning"],

		name: {
			en: "Headbutt",
			fr: "Coup d'Boule",
			es: "Golpe Cabeza",
			'es-mx': "Golpe Cabeza",
			de: "Kopfnuss",
			it: "Bottintesta",
			pt: "Cabeçada"
		},

		damage: 30
	}],

	retreat: 2,
	regulationMark: "I",

	description: {
		en: "This Pokémon is full of life energy. It continually sheds its skin and grows steadily larger.",
		fr: "Ce Pokémon est plein de vitalité. Il grandit de plus en plus chaque fois qu'il mue.",
		de: "Dieses Pokémon strotzt vor Lebensenergie. Es häutet sich ständig und wird dadurch größer."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869761,
			tcgplayer: 675962,
			cardtrader: 370788
		}
	},
	{
		type: "normal",
		stamp: ["player-rewards-program"],
		thirdParty: {
			cardmarket: 894128,
			tcgplayer: 704413
		}
	},
	{
		type: "reverse",
		foil: "loveball",
		thirdParty: {
			cardmarket: 870370,
			tcgplayer: 676969,
			cardtrader: 371060
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870369,
			tcgplayer: 677109,
			cardtrader: 371201
		}
	},
],
}

export default card
