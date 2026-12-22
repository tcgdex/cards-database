import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Arceus",
		de: "Arceus",
		fr: "Arceus"
	},

	illustrator: "TOKIYA",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [493],

	hp: 90,

	types: [
		"Metal"
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Metal",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Metal Barrier",
				de: "Metallbarriere",
				fr: "Barrière métallique"
			},
			effect: {
				en: "Prevent all effects of attacks, including damage, done to Arceus by Pokémon LV.X during your opponent's next turn.",
				de: "Verhindere während des nächsten Zuges deines Gegners alle Effekte von Angriffen, einschließlich Schaden, die Arceus von gegnerischen Pokémon LV.X zugefügt würden.",
				fr: "Prévenez tous les effets d'attaques, dégâts inclus, infligés à Arceus par des Pokémon NIV.X lors du prochain tour de votre adversaire."
			},
			damage: 40,

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "×2"
		},
	],

	resistances: [
		{
			type: "Psychic",
			value: "-20"
		},
	],

	retreat: 2,

	description: {
		en: "It is described in mythology as the Pokémon that shaped the universe with its 1,000 arms.",
		de: "Die Mythologie nennt dieses PKMN als Former des Universum, wobei es seine tausend Arme eingesetzt hat."
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 278871,
				tcgplayer: 83600,
				cardtrader: 125889
			}
		}
	]
}

export default card
