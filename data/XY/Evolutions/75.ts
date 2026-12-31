import { Card } from '../../../interfaces'
import Set from '../Evolutions'

const card: Card = {
	name: {
		en: "Charizard Spirit Link",
		fr: "Lien Spirituel Dracaufeu",
		es: "Vínculo Espiritual de Charizard",
		it: "Legame Mentale con Charizard",
		pt: "Elo Espiritual de Charizard",
		de: "Gluraks Geistesbund"
	},

	illustrator: "5ban Graphics",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,
	cameoDexIds: [6],

	effect: {
		fr: "Votre tour ne se termine pas si le Pokémon auquel cette carte est attachée devient M-Dracaufeu-EX.",
		en: "Your turn does not end if the Pokémon this card is attached to becomes M Charizard-EX.",
		es: "Tu turno no termina si el Pokémon al que está unida esta carta se convierte en M-Charizard-EX.",
		it: "Il tuo turno non finisce se il Pokémon a cui è assegnata questa carta diventa M Charizard-EX.",
		pt: "Sua vez de jogar não terminará se o Pokémon ao qual este card está ligado tornar-se M-Charizard-EX.",
		de: "Lege 1 Pokémon-Ausrüstung an 1 deiner Pokémon an, an das noch keine Pokémon-Ausrüstung angelegt ist. Dein Zug endet nicht, wenn das Pokémon, an das diese Karte angelegt ist, zu M-Glurak-EX wird. Du kannst während deines Zuges (vor deinem Angriff) beliebig viele Itemkarten spielen."
	},

	trainerType: "Tool",

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 293435,
				tcgplayer: 124088
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 293435,
				tcgplayer: 124088
			}
		},
	]
}

export default card
