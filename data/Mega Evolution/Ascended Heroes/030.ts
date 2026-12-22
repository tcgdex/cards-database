import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Pignite",
		fr: "Grotichon",
		es: "Pignite",
		'es-mx': "Pignite",
		de: "Ferkokel",
		it: "Pignite",
		pt: "Pignite"
	},

	evolveFrom: {
		en: "Tepig",
		fr: "Gruikui",
		es: "Tepig",
		'es-mx': "Tepig",
		de: "Floink",
		it: "Tepig",
		pt: "Tepig",
	},

	illustrator: "Aliya Chen",
	rarity: "Uncommon",
	category: "Pokemon",
	dexId: [499],
	hp: 110,
	types: ["Fire"],
	stage: "Stage1",

	attacks: [{
		cost: ["Fire", "Fire", "Colorless"],

		name: {
			en: "Super Singe",
			fr: "Super Roussi",
			es: "Superquemadura",
			'es-mx': "Superquemadura",
			de: "Super-Versengung",
			it: "Super Scottata",
			pt: "Superchamuscada"
		},

		effect: {
			en: "Your opponent's Active Pokémon is now Burned.",
			fr: "Le Pokémon Actif de votre adversaire est maintenant Brûlé.",
			es: "El Pokémon Activo de tu rival pasa a estar Quemado.",
			'es-mx': "El Pokémon Activo de tu rival ahora está Quemado.",
			de: "Das Aktive Pokémon deines Gegners ist jetzt verbrannt.",
			it: "Il Pokémon attivo del tuo avversario viene bruciato.",
			pt: "O Pokémon Ativo do seu oponente agora está Queimado."
		},

		damage: 70
	}],

	weaknesses: [
		{
			type: "Water",
			value: "×2",
		},
	],
	retreat: 3,
	regulationMark: "J",

	description: {
		en: "The more it eats, the more fuel it has to make the fire in its stomach stronger. This fills it with even more power.",
		fr: "Plus il mange, plus il a de combustible pour attiser les flammes dans son estomac, ce qui lui permet de déployer davantage de puissance.",
		de: "Je mehr es frisst, desto mehr Brennstoff hat es, um das Feuer in seinem Magen zu schüren und so seine Kraft zu erhöhen."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869641,
			tcgplayer: 675842,
			cardtrader: 370668
		}
	},
	{
		type: "reverse",
		foil: "friendball",
		thirdParty: {
			cardmarket: 870186,
			tcgplayer: 676877,
			cardtrader: 370967
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870185,
			tcgplayer: 677017,
			cardtrader: 371108
		}
	},
],
}

export default card
