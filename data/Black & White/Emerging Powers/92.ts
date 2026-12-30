import { Card } from '../../../interfaces'
import Set from '../Emerging Powers'

const card: Card = {
	name: {
		en: "Crushing Hammer",
		fr: "Maillet Écrasant",
		es: "Martillo Demoledor",
		it: "Martello Dirompente",
		pt: "Martelo Esmagador",
		de: "Schmetterhammer"
	},

	illustrator: "5ban Graphics",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		fr: "Lancez une pièce. Si c’est face, défaussez une Énergie attachée à 1 des Pokémon de votre adversaire.",
		en: "Flip a coin. If heads, discard an Energy attached to 1 of your opponent’s Pokémon.",
		es: "Lanza una moneda. Si sale cara, descarta una Energía unida a 1 de los Pokémon de tu rival.",
		it: "Lancia una moneta. Se esce testa, scarta un’Energia assegnata a uno dei Pokémon del tuo avversario.",
		pt: "Você pode jogar tantos cards de Item quanto desejar na sua vez (antes de atacar).",
		de: "Wirf 1 Münze. Lege bei „Kopf“ 1 an ein gegnerisches Pokémon angelegte Energie auf den Ablagestapel deines Gegners. Du kannst während deines Zuges (vor deinem Angriff) beliebig viele Itemkarten spielen."
	},

	trainerType: "Item",

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 280057,
				tcgplayer: 84505,
				cardtrader: 118284
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 280057,
				tcgplayer: 84505,
				cardtrader: 118284
			}
		},
	],
}

export default card
