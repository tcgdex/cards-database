import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	description: {
		en: "It guides Volbeat to draw signs in the night sky. There are scholars who research the meaning of these signs.",
		fr: "La nuit, il guide des Muciole pour dessiner des symboles dans le ciel. Des scientifiques en étudient les significations."
	},

	name: {
		en: "Illumise",
		fr: "Lumivole",
		de: "Illumise",
		es: "Illumise",
		it: "Illumise",
		'es-mx': "Illumise",
		pt: "Illumise"
	},

	illustrator: "Shibuzoh.",
	rarity: "Common",
	category: "Pokemon",
	dexId: [314],
	hp: 80,
	types: ["Grass"],
	stage: "Basic",

	abilities: [{
		type: "Ability",

		name: {
			en: "Supereffective Pheromones",
			fr: "Phéromones Super Efficaces",
			de: "Sehr effektive Pheromone",
			es: "Feromonas Supereficaces",
			it: "Feromoni Superefficaci",
			'es-mx': "Feromonas Supereficaces",
			pt: "Feromônios Supereficazes"
		},

		effect: {
			en: "If you have Volbeat in play, apply Weakness for both Active Pokémon as ×3.",
			fr: "Si vous avez Muciole en jeu, la Faiblesse des deux Pokémon Actifs est de ×3.",
			de: "Wenn du Volbeat im Spiel hast, verrechne Schwäche bei beiden Aktiven Pokémon als ×3.",
			es: "Si tienes a Volbeat en juego, aplica una Debilidad de × 3 a ambos Pokémon Activos.",
			it: "Se hai Volbeat in gioco, la debolezza di entrambi i Pokémon attivi è ×3.",
			'es-mx': "Si tienes Volbeat en juego, aplica Debilidad de × 3 a ambos Pokémon Activos.",
			pt: "Se você tiver Volbeat em jogo, aplique Fraqueza a ambos os Pokémon Ativos de ×3."
		}
	}],

	attacks: [{
		name: {
			en: "Ram",
			fr: "Collision",
			de: "Ramme",
			es: "Apisonar",
			it: "Carica",
			'es-mx': "Colisión",
			pt: "Aríete"
		},

		damage: 30,
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "J",
	variants: [
		{
			type: "normal",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907610,
				tcgplayer: 716438,
				cardtrader: 406665
			}
		}
	],
}

export default card
