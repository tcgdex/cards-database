import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Mega Emboar ex",
		fr: "Méga-Roitiflam-ex",
		es: "Mega-Emboar ex",
		'es-mx': "Mega-Emboar ex",
		de: "Mega-Flambirex-ex",
		it: "Mega Emboar-ex",
		pt: "Mega Emboar ex"
	},
	evolveFrom: {
		en: "Pignite",
		de: "Ferkokel",
		es: "Pignite",
		'es-mx': "Pignite",
		fr: "Grotichon",
		it: "Pignite",
		pt: "Pignite",
	},

	suffix: "ex",
	illustrator: "nagimiso",
	rarity: "Special illustration rare",
	category: "Pokemon",
	dexId: [500],
	hp: 380,
	types: ["Fire"],
	stage: "MEGA",

	attacks: [{
		cost: ["Fire", "Fire", "Colorless"],

		name: {
			en: "Crimson Blast",
			fr: "Explosion Écarlate",
			es: "Estallido Carmesí",
			'es-mx': "Explosión Carmesí",
			de: "Feuerrote Explosion",
			it: "Vermiglioscoppio",
			pt: "Explosão Carmim"
		},

		effect: {
			en: "This Pokémon also does 60 damage to itself.",
			fr: "Ce Pokémon s'inflige aussi 60 dégâts.",
			es: "Este Pokémon también se hace 60 puntos de daño a sí mismo.",
			'es-mx': "Este Pokémon también se hace 60 puntos de daño a sí mismo.",
			de: "Dieses Pokémon fügt auch sich selbst 60 Schadenspunkte zu.",
			it: "Questo Pokémon infligge anche 60 danni a se stesso.",
			pt: "Este Pokémon também causa 60 pontos de dano a si mesmo."
		},

		damage: 320
	}],

	weaknesses: [
		{
			type: "Water",
			value: "×2",
		},
	],
	retreat: 4,
	regulationMark: "J",

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 869884,
				tcgplayer: 676085,
				cardtrader: 370911
			}
		}
	],
}

export default card
