import { Card } from '../../../interfaces'
import Set from '../Sword & Shield'

const card: Card = {
	name: {
		en: "Professor's Research (Professor Magnolia)",
		fr: "Recherches Professorales (Professeure Magnolia)",
		es: "Investigación de Profesores (Profesora Magnolia)",
		it: "Ricerca Accademica (Prof.ssa Flora)",
		pt: "Pesquisa de Professores (Profª Magnólia)",
		de: "Forschung des Professors (Prof. Magnolica)"
	},

	illustrator: "Yusuke Ohmura",
	rarity: "Holo Rare",
	category: "Trainer",
	set: Set,

	effect: {
		en: "Discard your hand and draw 7 cards.",
		fr: "Défaussez votre main, puis piochez 7 cartes.",
		es: "Descarta las cartas de tu mano y roba 7 cartas.",
		it: "Scarta le carte che hai in mano e pesca sette carte.",
		pt: "Descarte a sua mão e compre 7 cartas.",
		de: "Lege deine Handkarten auf deinen Ablagestapel und ziehe 7 Karten. Du kannst während deines Zuges nur 1 Unterstützerkarte spielen."
	},

	trainerType: "Supporter",
	regulationMark: "D",

	variants: [
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 436984,
				tcgplayer: 208508,
				cardtrader: 129362
			}
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 436984,
				tcgplayer: 208508,
				cardtrader: 129362
			}
		}
	]
}

export default card
