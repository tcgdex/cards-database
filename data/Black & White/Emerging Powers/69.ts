import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Mandibuzz",
		fr: "Vaututrice",
		es: "Mandibuzz",
		it: "Mandibuzz",
		pt: "Mandibuzz",
		de: "Grypheldis"
	},

	illustrator: "Mitsuhiro Arita",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [
		630,
	],

	hp: 90,

	types: [
		"Darkness",
	],

	evolveFrom: {
		en: "Vullaby",
		fr: "Vostourno",
		de: "Skallyk",
		it: "Vullaby",
		es: "Vullaby"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Darkness",
			],
			name: {
				en: "Bone Rush",
				fr: "Charge-Os",
				de: "Knochenhatz",
				it: "Ossoraffica",
				es: "Ataque Óseo"
			},
			effect: {
				en: "Flip a coin until you get tails. This attack does 30 damage times the number of heads.",
				fr: "Lancez une pièce jusqu'à ce que vous obteniez un côté pile. Cette attaque inflige 30 dégâts multipliés par le nombre de côtés face.",
				de: "Wirf so lang 1 Münze, bis zum ersten Mal das Ergebnis „Zahl“ kommt. Dieser Angriff fügt 30 Schadenspunkte mal der Anzahl „Kopf“ zu."
			},
			damage: "30×",

		},
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Dark Pulse",
				fr: "Vibrobscur",
				de: "Finsteraura",
				it: "Neropulsar",
				es: "Pulso Umbrío"
			},
			effect: {
				en: "Does 10 more damage for each Darkness Energy attached to all of your Pokémon.",
				fr: "Inflige 10 dégâts supplémentaires pour chaque Énergie Darkness attachée à tous vos Pokémon.",
				de: "Dieser Angriff fügt für jede {D}-Energie, die an deine Pokémon angelegt ist, 10 weitere Schadenpunkte zu."
			},
			damage: "20+",

		},
	],

	weaknesses: [
		{
			type: "Lightning",
			value: "×2"
		},
	],

	resistances: [
		{
			type: "Fighting",
			value: "-20"
		},
	],

	retreat: 1,

	description: {
		en: "Watching from the sky, they swoop to strike weakened Pokémon on the ground. They decorate themselves with bones.",
		de: "Es überblickt das Areal aus der Luft und stürzt sich auf ein geschwächtes Opfer. Trägt gern Knochenschmuck."
	},

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 280034,
				tcgplayer: 87151,
				cardtrader: 118237
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 280034,
				tcgplayer: 87151,
				cardtrader: 118237
			}
		},
	],
}

export default card
