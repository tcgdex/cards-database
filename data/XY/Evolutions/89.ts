import { Card } from '../../../interfaces'
import Set from '../Evolutions'

const card: Card = {
	name: {
		en: "Venusaur Spirit Link",
		fr: "Lien Spirituel Florizarre",
		es: "Vínculo Espiritual de Venusaur",
		it: "Legame Mentale con Venusaur",
		pt: "Elo Espiritual de Venusaur",
		de: "Bisaflors Geistesbund"
	},

	illustrator: "5ban Graphics",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,
	cameoDexIds: [3],

	effect: {
		fr: "Votre tour ne se termine pas si le Pokémon auquel cette carte est attachée devient M-Florizarre-EX.",
		en: "Your turn does not end if the Pokémon this card is attached to becomes M Venusaur-EX.",
		es: "Tu turno no termina si el Pokémon al que está unida esta carta se convierte en M-Venusaur-EX.",
		it: "Il tuo turno non finisce se il Pokémon a cui è assegnata questa carta diventa M Venusaur-EX.",
		pt: "Sua vez de jogar não terminará se o Pokémon ao qual este card está ligado tornar-se M-Venusaur-EX.",
		de: "Lege 1 Pokémon-Ausrüstung an 1 deiner Pokémon an, an das noch keine Pokémon-Ausrüstung angelegt ist. Dein Zug endet nicht, wenn das Pokémon, an das diese Karte angelegt ist, zu M-Bisaflor-EX wird. Du kannst während deines Zuges (vor deinem Angriff) beliebig viele Itemkarten spielen."
	},

	trainerType: "Tool",

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 293451,
				tcgplayer: 124102
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 293451,
				tcgplayer: 124102
			}
		},
	]
}

export default card
