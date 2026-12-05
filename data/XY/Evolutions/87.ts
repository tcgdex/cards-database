import { Card } from '../../../interfaces'
import Set from '../Evolutions'

const card: Card = {
	name: {
		en: "Super Potion",
		fr: "Super Potion",
		es: "Superpoción",
		it: "Superpozione",
		pt: "Superpoção",
		de: "Supertrank"
	},

	illustrator: "Keiji Kinebuchi",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		fr: "Soignez 60 dégâts à l'un de vos Pokémon. Dans ce cas, défaussez une Énergie attachée au Pokémon choisi.",
		en: "Heal 60 damage from 1 of your Pokémon. If you do, discard an Energy attached to that Pokémon.",
		es: "Cura 60 puntos de daño a 1 de tus Pokémon. Si lo haces, descarta 1 Energía unida a ese Pokémon.",
		it: "Cura uno dei tuoi Pokémon da 60 danni. Se lo fai, scarta un'Energia assegnata a quel Pokémon.",
		pt: "Cure 60 de danos de 1 dos seus Pokémon. Se fizer isso, descarte uma Energia ligada àquele Pokémon.",
		de: "Heile 60 Schadenspunkte bei 1 deiner Pokémon. Wenn du das machst, lege 1 an dieses Pokémon angelegte Energie auf deinen Ablagestapel. Du kannst während deines Zuges (vor deinem Angriff) beliebig viele Itemkarten spielen."
	},

	trainerType: "Item",

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 293449,
				tcgplayer: 124100
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 293449,
				tcgplayer: 124100
			}
		},
	]
}

export default card
