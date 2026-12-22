import { Card } from '../../../interfaces'
import Set from '../Sword & Shield'

const card: Card = {
	name: {
		en: "Bede",
		fr: "Travis",
		es: "Berto",
		it: "Beet",
		pt: "Beda",
		de: "Betys"
	},

	illustrator: "Naoki Saito",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		en: "Attach a basic Energy card from your hand to 1 of your Benched Pokémon.",
		fr: "Attachez une carte Énergie de base de votre main à l'un de vos Pokémon de Banc.",
		es: "Une 1 carta de Energía Básica de tu mano a 1 de tus Pokémon en Banca.",
		it: "Assegna a uno dei tuoi Pokémon in panchina una carta Energia base dalla tua mano.",
		pt: "Ligue 1 carta de Energia básica da sua mão a 1 dos seus Pokémon no Banco.",
		de: "Lege 1 Basis-Energiekarte aus deiner Hand an 1 Pokémon auf deiner Bank an. Du kannst während deines Zuges nur 1 Unterstützerkarte spielen."
	},

	trainerType: "Supporter",
	regulationMark: "D",

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 436879,
				tcgplayer: 208481,
				cardtrader: 129320
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 436879,
				tcgplayer: 208481,
				cardtrader: 129320
			}
		}
	],
}

export default card
