import { Card } from '../../../interfaces'
import Set from '../Emerald'

const card: Card = {
	name: {
		en: "Metal Energy",
		fr: "Énergie Métal",
		de: "Metall-Energie"
	},

	illustrator: "Milky Isobe",
	rarity: "Rare",
	category: "Energy",
	set: Set,
	energyType: "Special",

	effect: {
		en: "Damage done by attacks to the Pokémon that Metal Energy is attached to is reduced by 10 (after applying Weakness and Resistance). Ignore this effect if the Pokémon that Metal Energy is attached to isn't Metal. Metal Energy provides Metal Energy. (Doesn't count as a Basic card.)",
		de: "Schaden, der dem Pokémon, an das Metall-Energie angelegt ist, durch Angriffe zugefügt wird, wird um 10 reduziert (nachdem Schwäche und Resistenz verrechnet wurden). Dieser Effekt wirkt nur, wenn die Metall-Energie an einem Pokémon vom Typ  angelegt ist. Metall-Energie liefert -Energie. (Zählt nicht als Basis-Energiekarte.)",
		fr: "Les dégâts infligés par des attaques au Pokémon auquel Énergie Métal est attachée sont réduits de 10 (après application de la Faiblesse et de la Résistance). Ignorez cet effet si le Pokémon auquel Énergie Métal est attachée n'est pas un Pokémon Métal. Énergie Métal fournit de l'Énergie Métal. (Elle ne compte pas comme carte Énergie de base).",
	},

	thirdParty: {
		tcgplayer: 87357,
		cardmarket: 276599
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 87357,
				cardmarket: 276599,
				cardtrader: 115913
			},
		},
		{
			type: "reverse",
			stamp: ["set-logo"],
			thirdParty: {
				tcgplayer: 87357,
				cardmarket: 276599,
				cardtrader: 115913
			},
		},
		{
			type: "normal",
			stamp: ["curran-hill"],
			thirdParty: {
				tcgplayer: 477553,
				cardmarket: 871581
			},
		},
		{
			type: "normal",
			stamp: ["takashi-yoneda"],
			thirdParty: {
				tcgplayer: 477554,
				cardmarket: 871582
			},
		}
	],
}

export default card
