import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Swanna",
		fr: "Lakmécygne",
		es: "Swanna",
		it: "Swanna",
		pt: "Swanna",
		de: "Swaroness"
	},

	illustrator: "Atsuko Nishida",
	rarity: "Rare",
	category: "Pokemon",
	set: Set,

	dexId: [
		581,
	],

	hp: 90,

	types: [
		"Water",
	],

	evolveFrom: {
		en: "Ducklett",
		fr: "Couaneton",
		de: "Piccolente",
		it: "Ducklett",
		es: "Ducklett"
	},

	stage: "Stage1",

	attacks: [
		{
			cost: [
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Wing Dance",
				fr: "Danse Aérienne",
				de: "Schwingentanz",
				it: "Ballalato",
				es: "Danza Ala"
			},
			effect: {
				en: "Flip a coin. If heads, prevent all effects of attacks, including damage, done to this Pokémon during your opponent's next turn.",
				fr: "Lancez une pièce. Si c'est face, évitez tous les effets d'attaques (y compris les dégâts) infligés à ce Pokémon pendant le prochain tour de votre adversaire.",
				de: "Wirf 1 Münze. Verhindere bei „Kopf“ während des nächsten Zuges deines Gegners alle Effekte von Angriffen, einschließlich Schaden, die diesem Pokémon zugefügt werden."
			},
			damage: 30,

		},
		{
			cost: [
				"Water",
				"Colorless",
				"Colorless",
			],
			name: {
				en: "Air Slash",
				fr: "Lame d'Air",
				de: "Luftschnitt",
				it: "Eterelama",
				es: "Tajo Aéreo"
			},
			effect: {
				en: "Discard an Energy attached to this Pokémon.",
				fr: "Défaussez une Énergie attachée à ce Pokémon.",
				de: "Lege 1 an dieses Pokémon angelegte Energie auf deinen Ablagestapel."
			},
			damage: 70,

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
		en: "It administers sharp, powerful pecks with its bill. It whips its long neck to deliver forceful repeated strikes.",
		de: "Es beugt seinen langen Hals, um mehrmals in Folge mit seinem Schnabel zu einer gnadenlosen Pick-Attacke anzusetzen."
	},

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 279992,
				tcgplayer: 89685,
				cardtrader: 118151
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 279992,
				tcgplayer: 89685,
				cardtrader: 118151
			}
		},
	],
}

export default card
