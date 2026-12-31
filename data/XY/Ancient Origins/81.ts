import { Card } from '../../../interfaces'
import Set from '../Ancient Origins'

const card: Card = {
	name: {
		en: "Tyranitar Spirit Link",
		fr: "Lien Spirituel Tyranocif",
		es: "Vínculo Espiritual de Tyranitar",
		it: "Legame Mentale con Tyranitar",
		pt: "Elo Espiritual de Tyranitar",
		de: "Despotars Geistesbund"
	},

	illustrator: "5ban Graphics",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,
	cameoDexIds: [248],

	effect: {
		fr: "Votre tour ne se termine pas si le Pokémon auquel cette carte est attachée devient M-Tyranocif-EX.",
		en: "Your turn does not end if the Pokémon this card is attached to becomes M Tyranitar-EX.",
		es: "Tu turno no termina si el Pokémon al que está unida esta carta se convierte en M-Tyranitar-EX.",
		it: "Il tuo turno non finisce se il Pokémon a cui è assegnata questa carta diventa M Tyranitar-EX.",
		pt: "A sua vez não terminará se o Pokémon ao qual este card está ligado tornar-se M-Tyranitar-EX.",
		de: "Dein Zug endet nicht, wenn das Pokémon, an das diese Karte angelegt ist, zu M-Despotar-EX wird."
	},

	trainerType: "Tool",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 284262,
				tcgplayer: 101503,
				cardtrader: 109997
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 284262,
				tcgplayer: 101503,
				cardtrader: 109997
			}
		}
	],
}

export default card
