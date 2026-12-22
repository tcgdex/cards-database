import { Card } from '../../../interfaces'
import Set from '../Ancient Origins'

const card: Card = {
	name: {
		en: "Trainers' Mail",
		fr: "Courrier du Dresseur",
		es: "Correo de Entrenadores",
		it: "Posta Allenatori",
		pt: "Correio de Treinadores",
		de: "Trainer-Post"
	},

	illustrator: "Toyste Beach",
	rarity: "Secret Rare",
	category: "Trainer",
	set: Set,

	effect: {
		fr: "Regardez les 4 cartes du dessus de votre deck. Vous pouvez montrer une carte Dresseur que vous y trouvez (à part Courrier du Dresseur) et l'ajouter à votre main. Mélangez les autres cartes avec votre deck.",
		en: "Look at the top 4 cards of your deck. You may reveal a Trainer card you find there (except for Trainers' Mail) and put it into your hand. Shuffle the other cards back into your deck.",
		es: "Mira las 4 primeras cartas de tu baraja. Puedes enseñar 1 carta de Entrenador que encuentres entre ellas (excepto Correo de Entrenadores) y ponerla en tu mano. Pon el resto de cartas de nuevo en tu baraja y barájalas todas.",
		it: "Guarda le prime quattro carte del tuo mazzo. Puoi mostrare una carta Allenatore presente tra quelle carte (a eccezione di Posta Allenatori) e aggiungerla alle carte che hai in mano. Poi rimischia le altre carte nel tuo mazzo.",
		pt: "Olhe os 4 cards de cima do seu baralho. Você poderá revelar um card de Treinador que encontrar (exceto Correio de Treinadores) e colocá-lo em sua mão. Embaralhe os demais cards de volta.",
		de: "Schau dir die obersten 4 Karten deines Decks an. Falls du dort 1 Trainerkarte (außer Trainer-Post) findest, kannst du sie deinem Gegner zeigen und auf deine Hand nehmen. Mische die anderen Karten zurück in dein Deck."
	},

	trainerType: "Item",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 284281,
				tcgplayer: 101522,
				cardtrader: 110019
			}
		}
	],
}

export default card
