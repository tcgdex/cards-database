import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Carkol",
		fr: "Wagomine",
		es: "Carkol",
		'es-mx': "Carkol",
		de: "Wagong",
		it: "Carkol",
		pt: "Carkol"
	},

	evolveFrom: {
		en: "Rolycoly",
		fr: "Charbi",
		es: "Rolycoly",
		'es-mx': "Rolycoly",
		de: "Klonkett",
		it: "Rolycoly",
		pt: "Rolycoly",
	},

	illustrator: "Apios",
	rarity: "Common",
	category: "Pokemon",
	dexId: [838],
	hp: 110,
	types: ["Fighting"],
	stage: "Stage1",

	attacks: [{
		cost: ["Fighting"],

		name: {
			en: "Guard Press",
			fr: "Pression de Garde",
			es: "Presión de Guardia",
			'es-mx': "Prensa Guardiana",
			de: "Schutzdruck",
			it: "Pressadifesa",
			pt: "Aperto Protetor"
		},

		effect: {
			en: "During your opponent's next turn, this Pokémon takes 20 less damage from attacks (after applying Weakness and Resistance).",
			fr: "Pendant le prochain tour de votre adversaire, ce Pokémon subit 20 dégâts de moins provenant des attaques (après application de la Faiblesse et de la Résistance).",
			es: "Durante el próximo turno de tu rival, los ataques hacen 20 puntos de daño menos a este Pokémon (después de aplicar Debilidad y Resistencia).",
			'es-mx': "Durante el próximo turno de tu rival, este Pokémon recibe 20 puntos de daño menos de ataques (después de aplicar Debilidad y Resistencia).",
			de: "Während des nächsten Zuges deines Gegners werden diesem Pokémon durch Attacken 20 Schadenspunkte weniger zugefügt (nachdem Schwäche und Resistenz verrechnet wurden).",
			it: "Durante il prossimo turno del tuo avversario, questo Pokémon subisce 20 danni in meno dagli attacchi, dopo aver applicato debolezza e resistenza.",
			pt: "Durante o próximo turno do seu oponente, este Pokémon receberá 20 pontos de dano a menos de ataques (depois de aplicar Fraqueza e Resistência)."
		},

		damage: 20
	}, {
		cost: ["Fighting", "Colorless", "Colorless"],

		name: {
			en: "Power Gem",
			fr: "Rayon Gemme",
			es: "Joya de Luz",
			'es-mx': "Joya de Luz",
			de: "Juwelenkraft",
			it: "Gemmoforza",
			pt: "Gema Poderosa"
		},

		damage: 60
	}],

	weaknesses: [
		{
			type: "Grass",
			value: "×2",
		},
	],
	retreat: 3,
	regulationMark: "I",

	description: {
		en: "Due to the coal tar created inside it, the heap of coal on Carkol’s back never falls apart, even when the Pokémon rolls around at high speeds.",
		fr: "Grâce au goudron qu'il produit dans son tas de charbon, il peut avancer très rapidement sans que ce dernier s'affaisse.",
		de: "Der Kohlehaufen auf seinem Rücken zerfällt selbst bei sehr schneller Fortbewegung nicht, was an dem Teer liegt, den es darin produziert."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869730,
			tcgplayer: 675931,
			cardtrader: 370757
		}
	},
	{
		type: "reverse",
		foil: "duskball",
		thirdParty: {
			cardmarket: 870324,
			tcgplayer: 676946,
			cardtrader: 371037
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870323,
			tcgplayer: 677086,
			cardtrader: 371178
		}
	},
],
}

export default card
