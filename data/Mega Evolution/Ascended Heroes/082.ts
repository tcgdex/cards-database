import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Togekiss",
		fr: "Togekiss",
		es: "Togekiss",
		'es-mx': "Togekiss",
		de: "Togekiss",
		it: "Togekiss",
		pt: "Togekiss"
	},

	evolveFrom: {
		en: "Togetic",
		fr: "Togetic",
		es: "Togetic",
		'es-mx': "Togetic",
		de: "Togetic",
		it: "Togetic",
		pt: "Togetic",
	},

	illustrator: "Narano",
	rarity: "Rare",
	category: "Pokemon",
	dexId: [468],
	hp: 140,
	types: ["Psychic"],
	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			en: "Wonder Kiss",
			fr: "Bisou Merveilleux",
			es: "Beso Asombroso",
			'es-mx': "Beso Asombroso",
			de: "Wunderkuss",
			it: "Bacio Meraviglia",
			pt: "Kiss Surpresa"
		},

		effect: {
			en: "When your opponent's Active Pokémon is Knocked Out, flip a coin. If heads, take 1 more Prize card. The effect of Wonder Kiss doesn't stack.",
			fr: "Lorsque le Pokémon Actif de votre adversaire est mis K.O., lancez une pièce. Si c'est face, récupérez une carte Récompense supplémentaire. L'effet de Bisou Merveilleux n'est pas cumulable.",
			es: "Cuando el Pokémon Activo de tu rival queda Fuera de Combate, lanza 1 moneda. Si sale cara, coge 1 carta de Premio más. El efecto de Beso Asombroso no se acumula.",
			'es-mx': "Cuando el Pokémon Activo de tu rival queda Fuera de Combate, lanza 1 moneda. Si sale cara, toma 1 carta de Premio más. El efecto de Beso Asombroso no se acumula.",
			de: "Wenn das Aktive Pokémon deines Gegners kampfunfähig wird, wirf 1 Münze. Nimm bei Kopf 1 Preiskarte mehr. Der Effekt von Wunderkuss stapelt sich nicht.",
			it: "Quando il Pokémon attivo del tuo avversario viene messo KO, lancia una moneta. Se esce testa, prendi una carta Premio in più. L'effetto di Bacio Meraviglia non è cumulabile.",
			pt: "Quando o Pokémon Ativo do seu oponente for Nocauteado, jogue uma moeda. Se sair cara, pegue 1 carta de Prêmio a mais. O efeito de Kiss Surpresa não acumula."
		}
	}],

	attacks: [{
		cost: ["Colorless", "Colorless", "Colorless"],

		name: {
			en: "Speed Wing",
			fr: "Ailes Vives",
			es: "Ala Veloz",
			'es-mx': "Ala Veloz",
			de: "Turboschwinge",
			it: "Alaveloce",
			pt: "Asa da Velocidade"
		},

		damage: 140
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
		en: "These Pokémon are never seen anywhere near conflict or turmoil. In recent times, they’ve hardly been seen at all.",
		fr: "Il ne se montre jamais en temps de guerre ou de conflit. Ces derniers temps, il est rare de le croiser.",
		de: "Es zeigt sich nie an Orten, wo Streit und Zwietracht herrschen. In letzter Zeit wird es kaum noch gesehen."
	},

	variants: [
	{
		type: "holo",
		thirdParty: {
			cardmarket: 869693,
			tcgplayer: 675894,
			cardtrader: 370720
		}
	},
	{
		type: "reverse",
		foil: "loveball",
		thirdParty: {
			cardmarket: 870264,
			tcgplayer: 676916,
			cardtrader: 371006
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870263,
			tcgplayer: 677056,
			cardtrader: 371147
		}
	},
],
}

export default card
