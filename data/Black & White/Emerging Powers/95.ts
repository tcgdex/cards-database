import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Pokémon Catcher",
		fr: "Attrape-Pokémon",
		es: "Capturapokémon",
		it: "Acchiappa-Pokémon",
		pt: "Pegador de Pokémon",
		de: "Pokémon-Fänger"
	},

	illustrator: "5ban Graphics",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		fr: "Échangez le Pokémon Actif de votre adversaire avec 1 de ses Pokémon de Banc.",
		en: "Flip a coin. If heads, switch 1 of your opponent’s Benched Pokémon with his or her Active Pokémon.",
		es: "Lanza 1 moneda. Si sale cara, cambia 1 de los Pokémon en Banca de tu rival por su Pokémon Activo.",
		it: "Lancia una moneta. Se esce testa, scambia uno dei Pokémon nella panchina del tuo avversario con il suo Pokémon attivo.",
		pt: "Jogue uma moeda. Se sair cara, troque 1 dos Pokémon no Banco do seu oponente pelo Pokémon Ativo desse oponente.",
		de: "Tausche das Aktive Pokémon deines Gegners gegen 1 Pokémon auf seiner Bank aus. Du kannst während deines Zuges (vor deinem Angriff) beliebig viele Itemkarten spielen."
	},

	trainerType: "Item",

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 280060,
				tcgplayer: 88209,
				cardtrader: 118290
			}
		},
		{
			type: 'holo',
			stamp: ['player-rewards-program'],
			thirdParty: {
				cardmarket: 450093
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 280060,
				tcgplayer: 88209,
				cardtrader: 118290
			}
		},
	],
}

export default card
