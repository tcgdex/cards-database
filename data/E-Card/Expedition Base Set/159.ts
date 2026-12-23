import { Card } from '../../../interfaces'
import Set from '../Expedition Base Set'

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
		en: "Damage done by attacks to the Pokémon Metal Energy is attached to is reduced by 10 (after applying Weakness and Resistance). If the Pokémon Metal Energy is attached to isn't Metal, whenever it damages a Pokémon by an attack, reduce that damage by 10 (after applying Weakness and Resistance). Metal Energy provides Metal Energy. (Doesn't count as a basic Energy card.)",
		de: "Schaden, der dem Pokémon, an das Metall-Energie angelegt ist, durch Angriffe zugefügt wird, wird um 10 reduziert (nachdem Schwäche und Resistenz verrechnet wurden). Falls das Pokémon, an das Metall-Energie angelegt ist, nicht von Typ {D} ist, reduziere den Schaden jedesmal um 10, wenn es einem Pokémon mit einem Angriff Schaden zufügt (nachdem Schwäche und Resistenz verrechnet wurden). Metall-Energie liefert {D}-Energie. (Zählt nicht als Basis-Energiekarte.)",
		fr: "Des dégâts infligés au Pokémon lors d'une attaque au Pokémon sur lequel Énergie Métal est attachée sont réduits de 10 (après application de la Faiblesse et de la Résistance). Si le Pokémon sur lequel Énergie Métal est attachée n'est pas Métal, à chaque fois qu'il inflige des dégâts à un Pokémon lors d'une attaque, réduisez ces dégâts de 10 (après application de la Faiblesse et de la Résistance).",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 87370,
				cardmarket: 275034,
				cardtrader: 118864
			},
		},
		{
			type: "reverse",
			thirdParty: {
				tcgplayer: 87370,
				cardmarket: 275034,
				cardtrader: 118864
			},
		},
	],
	types: [
		"Metal"
	],
}

export default card
