import { Card } from '../../../interfaces'
import Set from '../Dragon Frontiers'

const card: Card = {
	name: {
		en: "Old Rod",
		fr: "Canne",
		de: "Angel"
	},

	illustrator: "Shizurow",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,
	trainerType: "Item",

	effect: {
		en: "Flip 2 coins. If both are heads, search your discard pile for a Basic Pokémon or Evolution card, show it to your opponent, and put it into your hand. If both are tails, search your discard pile for a Trainer card, show it to your opponent, and put it into your hand.",
		fr: "Lancez 2 pièces. Si ce sont deux faces, choisissez dans votre pile de défausse un Pokémon de base ou une carte Évolution, montrez-le (ou la) à votre adversaire et placez-le (ou la) dans votre main. Si ce sont deux piles, choisissez dans votre pile de défausse une carte Dresseur, montrez-la à votre adversaire et placez-la dans votre main.",
		de: "Wirf 2 Münzen. Wenn beide \"Kopf\" zeigen, durchsuche dienen Ablagestapel nach einer Basis-Pokémon- oder Evolutionskarte, zeige sie deinem Gegner und nimm sie auf die Hand. Wenn beide \"Zahl\" zeigen, durchsuche deinen Ablagestapel nach einer Trainerkarte, zeige sie deinem Gegner und nimm sie auf die Hand."
	},

	thirdParty: {
		cardmarket: 277283,
		tcgplayer: 87852
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 277283,
				tcgplayer: 87852,
				cardtrader: 115690
			}
		},
		{
			type: "normal",
			stamp: ["set-logo"]
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 277283,
				tcgplayer: 87852,
				cardtrader: 115690
			}
		}
	]
}

export default card
