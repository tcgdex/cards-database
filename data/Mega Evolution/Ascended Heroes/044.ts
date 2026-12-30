import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Sneasel",
		fr: "Farfuret",
		es: "Sneasel",
		'es-mx': "Sneasel",
		de: "Sniebel",
		it: "Sneasel",
		pt: "Sneasel"
	},

	illustrator: "Krgc",
	rarity: "Common",
	category: "Pokemon",
	dexId: [215],
	hp: 70,
	types: ["Water"],
	stage: "Basic",

	attacks: [{
		cost: ["Water"],

		name: {
			en: "Cut",
			fr: "Coupe",
			es: "Corte",
			'es-mx': "Corte",
			de: "Zerschneider",
			it: "Taglio",
			pt: "Cortar"
		},

		damage: 10
	}, {
		cost: ["Water", "Water"],

		name: {
			en: "Beset",
			fr: "Piégeage",
			es: "Acorralar",
			'es-mx': "Acorralar",
			de: "Einengen",
			it: "Importunare",
			pt: "Atazanar"
		},

		effect: {
			en: "During your opponent's next turn, the Defending Pokémon can't retreat.",
			fr: "Pendant le prochain tour de votre adversaire, le Pokémon Défenseur ne peut pas battre en retraite.",
			es: "Durante el próximo turno de tu rival, el Pokémon Defensor no puede retirarse.",
			'es-mx': "Durante el próximo turno de tu rival, el Pokémon Defensor no puede retirarse.",
			de: "Während des nächsten Zuges deines Gegners kann sich das Verteidigende Pokémon nicht zurückziehen.",
			it: "Durante il prossimo turno del tuo avversario, il Pokémon difensore non può ritirarsi.",
			pt: "Durante o próximo turno do seu oponente, o Pokémon Defensor não poderá recuar."
		},

		damage: 30
	}],

	weaknesses: [
		{
			type: "Metal",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "H",

	description: {
		en: "This is a smart and sneaky Pokémon. A pair may work together to steal eggs by having one lure the parents away.",
		fr: "Ces Pokémon rusés agissent parfois à deux pour voler des Œufs : l'un d'eux fait diversion, pendant que l'autre commet le méfait.",
		de: "Diese raffinierten Pokémon arbeiten bisweilen zu zweit, um Nester auszurauben. Während eines die Eltern weglockt, holt sich das andere die Eier."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869655,
			tcgplayer: 675856,
			cardtrader: 370682
		}
	},
	{
		type: "reverse",
		foil: "duskball",
		thirdParty: {
			cardmarket: 870208,
			tcgplayer: 676888,
			cardtrader: 370978
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870207,
			tcgplayer: 677028,
			cardtrader: 371119
		}
	},
],
}

export default card
