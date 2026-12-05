import { Card } from '../../../interfaces'
import Set from '../Evolutions'

const card: Card = {
	name: {
		en: "Blastoise Spirit Link",
		fr: "Lien Spirituel Tortank",
		es: "Vínculo Espiritual de Blastoise",
		it: "Legame Mentale con Blastoise",
		pt: "Elo Espiritual de Blastoise",
		de: "Turtoks Geistesbund"
	},

	illustrator: "5ban Graphics",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,
	cameoDexIds: [9],

	effect: {
		fr: "Votre tour ne se termine pas si le Pokémon auquel cette carte est attachée devient M-Tortank-EX.",
		en: "Your turn does not end if the Pokémon this card is attached to becomes M Blastoise-EX.",
		es: "Tu turno no termina si el Pokémon al que está unida esta carta se convierte en M-Blastoise-EX.",
		it: "Il tuo turno non finisce se il Pokémon a cui è assegnata questa carta diventa M Blastoise-EX.",
		pt: "Sua vez de jogar não terminará se o Pokémon ao qual este card está ligado tornar-se M-Blastoise-EX.",
		de: "Lege 1 Pokémon-Ausrüstung an 1 deiner Pokémon an, an das noch keine Pokémon-Ausrüstung angelegt ist. Dein Zug endet nicht, wenn das Pokémon, an das diese Karte angelegt ist, zu M-Turtok-EX wird. Du kannst während deines Zuges (vor deinem Angriff) beliebig viele Itemkarten spielen."
	},

	trainerType: "Tool",

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 293433,
				tcgplayer: 124086
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 293433,
				tcgplayer: 124086
			}
		},
	]
}

export default card
