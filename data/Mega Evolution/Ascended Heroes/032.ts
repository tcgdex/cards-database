import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "N's Darumaka",
		fr: "Darumarond de N",
		es: "Darumaka de N",
		'es-mx': "Darumaka de N",
		de: "Ns Flampion",
		it: "Darumaka di N",
		pt: "Darumaka do N"
	},

	illustrator: "Gemi",
	rarity: "Common",
	category: "Pokemon",
	dexId: [554],
	hp: 80,
	types: ["Fire"],
	stage: "Basic",

	attacks: [{
		cost: ["Colorless", "Colorless"],

		name: {
			en: "Rolling Tackle",
			fr: "Roulé-Boulé",
			es: "Placaje Giro",
			'es-mx': "Tacleada Rodante",
			de: "Rolltackle",
			it: "Rollazione",
			pt: "Golpe de Colisão Rolante"
		},

		damage: 20
	}, {
		cost: ["Fire", "Fire", "Colorless"],

		name: {
			en: "Flare",
			fr: "Flamboiement",
			es: "Llama",
			'es-mx': "Llama",
			de: "Flackern",
			it: "Fiammata",
			pt: "Chama"
		},

		damage: 50
	}],

	weaknesses: [
		{
			type: "Water",
			value: "×2",
		},
	],
	retreat: 2,
	regulationMark: "I",

	description: {
		en: "This popular symbol of good fortune will never fall over in its sleep, no matter how it’s pushed or pulled.",
		fr: "On a beau le pousser ou le tirer, quand il dort, rien ne le fait vaciller. Cette qualité lui a valu de devenir un emblème pour les porte-bonheurs.",
		de: "Während es schläft, lässt es sich nicht mal mit Gewalt umstoßen. Aus diesem Grund ist es ein beliebtes Motiv für Glücksbringer."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869643,
			tcgplayer: 675844,
			cardtrader: 370670
		}
	},
	{
		type: "reverse",
		foil: "pokeball",
		thirdParty: {
			cardmarket: 870188,
			tcgplayer: 676878,
			cardtrader: 370968
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870187,
			tcgplayer: 677018,
			cardtrader: 371109
		}
	},
],
}

export default card
