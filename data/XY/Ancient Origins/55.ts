import { Card } from '../../../interfaces'
import Set from '../Ancient Origins'

const card: Card = {
	name: {
		en: "Cottonee",
		fr: "Doudouvet",
		es: "Cottonee",
		it: "Cottonee",
		pt: "Cottonee",
		de: "Waumboll"
	},

	illustrator: "Kanako Eo",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [
		546,
	],

	hp: 40,

	types: [
		"Fairy",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Fairy",
			],
			name: {
				en: "Cotton Bed",
				fr: "Lit de Plumes",
				es: "Cama de Algodón",
				it: "Cotonsonno",
				pt: "Cama de Algodão",
				de: "Baumwollbett"
			},
			effect: {
				en: "Your opponent's Active Pokémon is now Asleep.",
				fr: "Le Pokémon Actif de votre adversaire est maintenant Endormi.",
				es: "El Pokémon Activo de tu rival pasa a estar Dormido.",
				it: "Il Pokémon attivo del tuo avversario viene addormentato.",
				pt: "O Pokémon Ativo do seu oponente agora está Adormecido.",
				de: "Das Aktive Pokémon deines Gegners schläft jetzt."
			},
			damage: 10,

		},
	],

	weaknesses: [
		{
			type: "Metal",
			value: "×2"
		},
	],

	resistances: [
		{
			type: "Darkness",
			value: "-20"
		},
	],

	retreat: 1,

	description: {
		en: "Perhaps because they feel more at ease in a group, they stick to others they find. They end up looking like a cloud.",
	},
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 284236,
				tcgplayer: 101477,
				cardtrader: 109947
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 284236,
				tcgplayer: 101477,
				cardtrader: 109947
			}
		}
	],
}

export default card
