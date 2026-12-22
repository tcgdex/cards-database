import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Haunter LV. 31",
		de: "Alpollo",
		it: "Haunter",
		es: "Haunter"
	},

	illustrator: "Tomokazu Komiya",
	rarity: "Uncommon",
	category: "Pokemon",
	set: Set,

	dexId: [93],
	
	hp: 70,

	types: [
		"Psychic"
	],

	evolveFrom: {
		en: "Gastly",
		de: "Nebulak",
		it: "Gastly",
		es: "Gastly"
	},

	stage: "Stage1",

	abilities: [
		{
			type: "Poke-BODY",
			name: {
				en: "Hidden Poison",
				de: "Verborgenes Gift"
			},
			effect: {
				en: "If Haunter is your Active Pokémon and is damaged by an opponent's attack (even if Haunter is Knocked Out), the Attacking Pokémon is now Poisoned.",
				de: "Wenn Alpollo dein Aktives Pokémon ist und durch einen gegnerischen Angriff Schaden erhält (auch wenn Alpollo dadurch kampfunfähig wird), ist das Angreifende Pokémon jetzt vergiftet."
			}
		},
	],

	attacks: [
		{
			cost: [
				"Psychic",
				"Colorless",
			],
			name: {
				en: "Tongue Spring",
				de: "Schnappzunge",
				it: "Linguelastico",
				es: "Lengua muelle"
			},
			effect: {
				en: "Choose 1 of your opponent's Pokémon. This attack does 20 damage to that Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)",
				de: "Wähle 1 Pokémon deines Gegners. Dieser Angriff fügt dem gewählten Pokémon 20 Schadenspunkte zu. (Wende Schwäche und Resistenz bei Pokémon auf der Bank nicht an.)"
			},

		},
	],

	weaknesses: [
		{
			type: "Darkness",
			value: "+20"
		},
	],

	resistances: [
		{
			type: "Colorless",
			value: "-20"
		},
	],

	retreat: 1,

	description: {
		en: "It likes to lurk in the dark and tap shoulders with a gaseous hand. Its touch causes endless shuddering.",
		de: "Lauert in der Dunkelheit. Die Berührung seiner gasförmigen Hand erzeugt endloses Schaudern."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 86029,
				cardmarket: 278913,
				cardtrader: 125766
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278913,
				tcgplayer: 86029,
				cardtrader: 125766
			}
		},
	],

}

export default card
