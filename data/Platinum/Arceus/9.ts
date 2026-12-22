import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Swalot LV. 40",
		de: "Schlukwech",
		it: "Swalot",
		es: "Swalot"
	},

	illustrator: "Aya Kusube",
	rarity: "Holo Rare",
	category: "Pokemon",
	set: Set,

	dexId: [317],
	
	hp: 100,

	types: [
		"Psychic"
	],

	evolveFrom: {
		en: "Gulpin",
		de: "Schluppuck",
		it: "Gulpin",
		es: "Gulpin"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Psychic",
			],
			name: {
				en: "Damage Roller",
				de: "Schadenswalze",
				it: "Rotoladanno",
				es: "Peligro rodante"
			},
			effect: {
				en: "Put damage counters on the Defending Pokémon until the Defending Pokémon has the same remaining HP as Swalot. (If the Defending Pokémon has the same or less remaining HP as Swalot, this attack does nothing.)",
				de: "Lege so viele Schadensmarken auf das Verteidigende Pokémon, bis das Verteidigende Pokémon gleich viel verbliebene KP hat wie Schlukwech. (Wenn das Verteidigende Pokémon nicht mehr verbliebene KP hat als Schlukwech, hat dieser Angriff keine Auswirkungen.)"
			},

		},
		{
			cost: [
				"Psychic",
				"Psychic",
				"Colorless",
			],
			name: {
				en: "Entangle Tackle",
				de: "Einschnürtackle",
				it: "Avvinghiazione",
				es: "Placaje aprisionante"
			},
			effect: {
				en: "You may do 50 damage plus 30 more damage. If you do, this attack does 30 damage to 1 of your Pokémon, and don't apply Weakness and Resistance to this damage.",
				de: "Du kannst mit diesem Angriff 50 Schadenspunkte plus 30 weitere Schadenspunkte zufügen. Wenn du das machst, fügt dieser Angriff 1 deiner Pokémon 30 Schadenspunkte zu, wende dabei Schwäche und Resistenz nicht an."
			},
			damage: "50+",

		},
	],

	weaknesses: [
		{
			type: "Psychic",
			value: "+20"
		},
	],

	retreat: 3,

	description: {
		en: "It swallows anything whole. It sweats toxic fluids from its follicles to douse foes.",
		de: "Es verschluckt alles in einem Stück und sondert giftige Stoffe ab, mit denen es Gegner besprüht."
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 89674,
				cardmarket: 278881,
				cardtrader: 125702
			}
		},
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 125057
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278881,
				tcgplayer: 89674,
				cardtrader: 125702
			}
		},
	],

}

export default card
