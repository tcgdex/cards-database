import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Froslass LV. 45",
		de: "Frosdedje",
		it: "Froslass",
		es: "Froslass"
	},

	illustrator: "TOKIYA",
	rarity: "Holo Rare",
	category: "Pokemon",
	set: Set,

	dexId: [478],
	
	hp: 80,

	types: [
		"Water"
	],

	evolveFrom: {
		en: "Snorunt",
		de: "Schneppke",
		it: "Snorunt",
		es: "Snorunt"
	},

	stage: "Stage1",

	abilities: [
		{
			type: "Poke-POWER",
			name: {
				en: "Snow Gift",
				de: "Schneegeschenk"
			},
			effect: {
				en: "Once during your turn, when you play Froslass from your hand to evolve 1 of your Pokémon, you may search your deck for any 1 card and put it into your hand. Shuffle your deck afterward.",
				de: "Einmal während deines Zuges, wenn du Frosdedje von deiner Hand spielst, um 1 deiner Pokémon zu entwickeln, kannst du dein Deck nach 1 beliebigen Karte durchsuchen und sie auf die Hand nehmen. Mische dein Deck danach."
			}
		},
	],

	attacks: [
		{
			cost: [
				"Water",
				"Colorless",
			],
			name: {
				en: "Ground Frost",
				de: "Bodenfrost",
				it: "Congelaterra",
				es: "Suelo escarchado"
			},
			effect: {
				en: "If there is any Stadium Card in play, this attack does nothing.",
				de: "Wenn sich eine Stadion-Karte im Spiel befindet, hat dieser Angriff keine Auswirkungen."
			},
			damage: 50,

		},
	],

	weaknesses: [
		{
			type: "Metal",
			value: "+20"
		},
	],

	retreat: 1,

	description: {
		en: "It freezes prey by blowing its -58 degrees F breath. It is said to then secretly display its prey.",
		de: "Friert Beute durch seinen - 50 Grad kalten Atem ein. Es soll diese Beute dann heimlich ausstellen."
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 85573,
				cardmarket: 278874,
				cardtrader: 125688
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278874,
				tcgplayer: 85573,
				cardtrader: 125688
			}
		},
	],

}

export default card
