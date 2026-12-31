import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Erika's Oddish",
		fr: "Mystherbe d'Erika",
		es: "Oddish de Erika",
		'es-mx': "Oddish de Erika",
		de: "Erikas Myrapla",
		it: "Oddish di Erika",
		pt: "Oddish da Érica"
	},

	illustrator: "Yoriyuki Ikegami",
	rarity: "Common",
	category: "Pokemon",
	dexId: [43],
	hp: 60,
	types: ["Grass"],
	stage: "Basic",

	attacks: [{
		cost: ["Grass"],

		name: {
			en: "Reckless Charge",
			fr: "Attaque Imprudente",
			es: "Carga Descuidada",
			'es-mx': "Carga Temeraria",
			de: "Waghalsiger Sturmangriff",
			it: "Carica Avventata",
			pt: "Carga Indomável"
		},

		effect: {
			en: "This Pokémon also does 10 damage to itself.",
			fr: "Ce Pokémon s'inflige aussi 10 dégâts.",
			es: "Este Pokémon también se hace 10 puntos de daño a sí mismo.",
			'es-mx': "Este Pokémon también se hace 10 puntos de daño a sí mismo.",
			de: "Dieses Pokémon fügt auch sich selbst 10 Schadenspunkte zu.",
			it: "Questo Pokémon infligge anche 10 danni a se stesso.",
			pt: "Este Pokémon também causa 10 pontos de dano a si mesmo."
		},

		damage: 30
	}],

	weaknesses: [
		{
			type: "Fire",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "J",

	description: {
		en: "When it is woken by moonlight, it wanders about. But during the day, it stays still underground.",
		fr: "Il vagabonde la nuit, réveillé par la lumière de la lune. En journée, il reste immobile, enfoui sous terre.",
		de: "Es erwacht bei Mondschein und wandert umher. Tagsüber verharrt es still unter der Erde."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 869612,
				tcgplayer: 675813,
				cardtrader: 370640
			}
		},
		{
			type: "reverse",
			foil: "pokeball",
			thirdParty: {
				cardmarket: 870136,
				tcgplayer: 676852,
				cardtrader: 370942
			}
		},
		{
			type: "reverse",
			foil: "energy",
			thirdParty: {
				cardmarket: 870135,
				tcgplayer: 676992,
				cardtrader: 371083
			}
		},
	],
}

export default card
