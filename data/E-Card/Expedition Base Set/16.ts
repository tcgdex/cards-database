import { Card } from '../../../interfaces'
import Set from '../Expedition Base Set'

const card: Card = {
	name: {
		en: "Machamp",
		fr: "Mackogneur",
		de: "Machomei"
	},

	illustrator: "Shin-ichi Yoshida",
	rarity: "Holo Rare",
	category: "Pokemon",
	set: Set,

	dexId: [68],

	hp: 120,

	types: [
		"Fighting"
	],

	evolveFrom: {
		en: "Machoke",
		fr: "Machopeur",
		de: "Maschock"
	},

	stage: "Stage2",

	abilities: [
		{
			type: "Poke-POWER",
			name: {
				en: "Terraforming",
				fr: "Terraformage",
				de: "Erdumwälzung"
			},
			effect: {
				en: "Once during your turn (before your attack), you may look at the top 4 cards of your deck and rearrange them as you like. This power can't be used if Machamp is affected by a Special Condition.",
				fr: "Une seule fois pendant votre tour (avant votre attaque), vous pouvez regarder les 4 cartes du dessus de votre deck et les remettre dans l'ordre que vous désirez. Ce pouvoir ne peut pas être utilisé si Mackogneur est affecté par un État spécial.",
				de: "Einmal während deines Zuges (vor deinem Angriff) kannst du dir die obersten 4 Karten deines Decks ansehen und sie in beliebiger Reihenfolge zurücklegen. Diese Fähigkeit kann nicht verwendet werden, falls Machomei von einem Speziellen Zustand betroffen ist."
			},
		},
	],

	attacks: [
		{
			cost: [
				"Fighting",
				"Fighting",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Iron Fist",
				fr: "Poing de fer",
				de: "Eisenfaust"
			},
			effect: {
				en: "Count the number of Pokémon you have in play with damage counters on them. Flip a coin. If heads, this attack does 50 damage plus 10 more damage for each of those Pokémon.",
				fr: "Comptez le nombre de vos Pokémon en jeu ayant des marqueurs de dégâts. Lancez une pièce. Si c'est face, cette attaque inflige 50 dégâts plus 10 dégâts supplémentaires pour chacun de ces Pokémon.",
				de: "Zähle die Anzahl der Pokémon, die du im Spiel hast und auf denen Schadensmarken liegen. Wirf eine Münze. Bei „Kopf“ fügt dieser Angriff 50 Schadenspunkte plus weitere 10 Schadenspunkte für jedes dieser Pokémon zu."
			},
			damage: "50+",

		},
	],

	weaknesses: [
		{
			type: "Psychic",
			value: "x2"
		},
	],
	retreat: 2,


	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 86960,
				cardmarket: 274891,
				cardtrader: 118578
			},
		},
		{
			type: "reverse",
			thirdParty: {
				tcgplayer: 86960,
				cardmarket: 274891,
				cardtrader: 118578
			},
		},
	],
}

export default card
