import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Charizard LV. 60",
		de: "Glurak",
		it: "Charizard",
		es: "Charizard"
	},

	illustrator: "Kagemaru Himeno",
	rarity: "Holo Rare",
	category: "Pokemon",
	set: Set,

	dexId: [6],
	
	hp: 140,

	types: [
		"Fire"
	],

	evolveFrom: {
		en: "Charmeleon",
		de: "Glutexo",
		it: "Charmeleon",
		es: "Charmeleon"
	},

	stage: "Stage2",

	abilities: [
		{
			type: "Poke-BODY",
			name: {
				en: "Fire Formation",
				de: "Feuerformation"
			},
			effect: {
				en: "Each of Charizard's attacks does 10 more damage for each Fire Pokémon on your Bench to your opponent's Active Pokémon (before applying Weakness and Resistance).",
				de: "Jeder Angriff von Glurak fügt den Aktiven Pokémon deines Gegners für jedes {R}-Pokémon auf deiner Bank 10 zusätzliche Schadenspunkte zu (bevor Schwäche und Resistenz verrechnet werden)."
			}
		},
	],

	attacks: [
		{
			cost: [
				"Fire",
			],
			name: {
				en: "Fire Wing",
				de: "Feuerflügel",
				it: "Alafiamma",
				es: "Ala ígnea"
			},

			damage: 30,

		},
		{
			cost: [
				"Fire",
				"Fire",
				"Colorless",
			],
			name: {
				en: "Burning Tail",
				de: "Brennender Schweif",
				it: "Bruciacoda",
				es: "Cola llameante"
			},
			effect: {
				en: "Discard a Fire Energy attached to Charizard.",
				de: "Lege 1 {R}-Energie, die an Glurak angelegt ist, auf deinen Ablagestapel."
			},
			damage: 80,

		},
	],

	weaknesses: [
		{
			type: "Water",
			value: "+30"
		},
	],

	resistances: [
		{
			type: "Fighting",
			value: "-20"
		},
	],

	retreat: 3,

	variants: [		{
			type: "holo",
			thirdParty: {
				tcgplayer: 84191,
				cardmarket: 278873,
				cardtrader: 125686
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278873,
				tcgplayer: 84191,
				cardtrader: 125686
			}
		},
		{
			type: "reverse",
			foil: "cracked-ice",
			thirdParty: {
				cardmarket: 278873,
				tcgplayer: 153234
			}
		},
	],

}

export default card
