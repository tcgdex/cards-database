import { Card } from '../../../interfaces'
import Set from '../Sword & Shield'

const card: Card = {
	name: {
		en: "Chinchou",
		fr: "Loupio",
		es: "Chinchou",
		it: "Chinchou",
		pt: "Chinchou",
		de: "Lampi"
	},

	illustrator: "Yukiko Baba",
	rarity: "Common",
	category: "Pokemon",
	set: Set,
	hp: 60,

	types: [
		"Lightning",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Lightning",
			],
			name: {
				en: "Luring Glow",
				fr: "Lueur Attrayante",
				es: "Resplandor Atrayente",
				it: "Brillincanto",
				pt: "Brilho Sedutor",
				de: "Lockendes Glühen"
			},
			effect: {
				en: "Switch 1 of your opponent's Benched Pokémon with their Active Pokémon.",
				fr: "Échangez l'un des Pokémon de Banc de votre adversaire contre son Pokémon Actif.",
				es: "Cambia 1 de los Pokémon en Banca de tu rival por su Pokémon Activo.",
				it: "Scambia uno dei Pokémon nella panchina del tuo avversario con il suo Pokémon attivo.",
				pt: "Troque 1 dos Pokémon no Banco do seu oponente pelo Pokémon Ativo dele(a).",
				de: "Tausche 1 Pokémon auf der Bank deines Gegners gegen sein Aktives Pokémon aus."
			},

		},
		{
			cost: [
				"Lightning",
				"Colorless",
			],
			name: {
				en: "Lightning Ball",
				fr: "Boule Éclair",
				es: "Bola Relámpago",
				it: "Fulminpalla",
				pt: "Bola de Raios",
				de: "Kugelblitz"
			},

			damage: 20,

		},
	],

	weaknesses: [
		{
			type: "Fighting",
			value: "×2"
		},
	],

	retreat: 1,
	regulationMark: "D",

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 436474,
				tcgplayer: 208367,
				cardtrader: 129156
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 436474,
				tcgplayer: 208367,
				cardtrader: 129156
			}
		}
	],

	description: {
		en: "Its antennae, which evolved from a fin, have both positive and negative charges flowing through them.",
		de: "Seine Antennen haben sich aus Flossen entwickelt und sind sowohl positiv als auch negativ geladen."
	},

	dexId: [170],
}

export default card
