import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	description: {
		en: "The absorption of starlight fuels this Pokémon's growth. The shell that encases it is harder than any known material.",
		fr: "La carapace qui le recouvre est plus dure que tout ce qui est connu par l'Homme. Il grandit en absorbant la lumière des étoiles."
	},

	name: {
		en: "Cosmoem",
		fr: "Cosmovum",
		de: "Cosmovum",
		es: "Cosmoem",
		it: "Cosmoem",
		'es-mx': "Cosmoem",
		pt: "Cosmoem"
	},

	illustrator: "Masako Tomii",
	rarity: "Common",
	category: "Pokemon",
	dexId: [790],
	hp: 100,
	types: ["Psychic"],
	stage: "Stage1",

	attacks: [{
		name: {
			en: "Stiffen",
			fr: "Raidissement",
			de: "Verhärten",
			es: "Endurecimiento",
			it: "Indurimento",
			'es-mx': "Fortalecimiento",
			pt: "Fortificar"
		},

		effect: {
			en: "During your opponent’s next turn, this Pokémon takes 60 less damage from attacks (after applying Weakness and Resistance).",
			fr: "Pendant le prochain tour de votre adversaire, ce Pokémon subit 60 dégâts de moins provenant des attaques (après application de la Faiblesse et de la Résistance).",
			de: "Während des nächsten Zuges deines Gegners werden diesem Pokémon durch Attacken 60 Schadenspunkte weniger zugefügt (nachdem Schwäche und Resistenz verrechnet wurden).",
			es: "Durante el próximo turno de tu rival, los ataques hacen 60 puntos de daño menos a este Pokémon (después de aplicar Debilidad y Resistencia).",
			it: "Durante il prossimo turno del tuo avversario, questo Pokémon subisce 60 danni in meno dagli attacchi, dopo aver applicato debolezza e resistenza.",
			'es-mx': "Durante el próximo turno de tu rival, este Pokémon recibe 60 puntos de daño menos de ataques <em>(después de aplicar Debilidad y Resistencia)</em>.",
			pt: "Durante o próximo turno do seu oponente, este Pokémon receberá 60 pontos de dano a menos de ataques (depois de aplicar Fraqueza e Resistência)."
		},

		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 3,
	regulationMark: "J",
	evolveFrom: {
		en: "Cosmog",
		de: "Cosmog",
		fr: "Cosmog",
		it: "Cosmog",
		es: "Cosmog",
		pt: "Cosmog"
	},
	variants: [
		{
			type: "normal",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907686,
				tcgplayer: 716475,
				cardtrader: 406740
			}
		}
	],
}

export default card
