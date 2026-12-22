import { Card } from '../../../interfaces'
import Set from '../Sword & Shield'

const card: Card = {
	name: {
		en: "Galarian Ponyta",
		fr: "Ponyta de Galar",
		es: "Ponyta de Galar",
		it: "Ponyta di Galar",
		pt: "Ponyta de Galar",
		de: "Galar-Ponita"
	},

	illustrator: "Saya Tsuruta",
	rarity: "Common",
	category: "Pokemon",
	set: Set,
	hp: 70,

	types: [
		"Psychic",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Psychic",
			],
			name: {
				en: "Psy Bolt",
				fr: "Choc Mental",
				es: "Rayo Psi",
				it: "Psico",
				pt: "Raio Psíquico",
				de: "Mentale Blockade"
			},
			effect: {
				en: "Flip a coin. If heads, your opponent's Active Pokémon is now Paralyzed.",
				fr: "Lancez une pièce. Si c'est face, le Pokémon Actif de votre adversaire est maintenant Paralysé.",
				es: "Lanza 1 moneda. Si sale cara, el Pokémon Activo de tu rival pasa a estar Paralizado.",
				it: "Lancia una moneta. Se esce testa, il Pokémon attivo del tuo avversario viene paralizzato.",
				pt: "Jogue 1 moeda. Se sair cara, o Pokémon Ativo do seu oponente ficará Paralisado.",
				de: "Wirf 1 Münze. Bei Kopf ist das Aktive Pokémon deines Gegners jetzt paralysiert."
			},
			damage: 10,

		},
	],

	weaknesses: [
		{
			type: "Darkness",
			value: "×2"
		},
	],

	resistances: [
		{
			type: "Fighting",
			value: "-30"
		},
	],

	retreat: 1,
	regulationMark: "D",

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 427206,
				tcgplayer: 206051,
				cardtrader: 129179
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 427206,
				tcgplayer: 206051,
				cardtrader: 129179
			}
		}
	],

	description: {
		en: "This Pokémon will look into your eyes and read the contents of your heart. If it finds evil there, it promptly hides away.",
		de: "Ein Blick in die Augen seines Gegenübers reicht ihm, um seine Absichten zu erkennen. Vor Leuten, die böse Gedanken hegen, läuft es sofort davon."
	},

	dexId: [77],
}

export default card
