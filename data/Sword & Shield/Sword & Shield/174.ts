import { Card } from '../../../interfaces'
import Set from '../Sword & Shield'

const card: Card = {
	name: {
		en: "Pokégear 3.0",
		fr: "Pokématos 3.0",
		es: "Pokégear 3.0",
		it: "Pokégear 3.0",
		pt: "Pokégear 3.0",
		de: "Pokécom 3.0"
	},

	illustrator: "Ryo Ueda",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		en: "Look at the top 7 cards of your deck. You may reveal a Supporter card you find there and put it into your hand. Shuffle the other cards back into your deck.",
		fr: "Regardez les 7 cartes du dessus de votre deck. Vous pouvez montrer une carte Supporter que vous y trouvez, puis l'ajouter à votre main. Mélangez les autres cartes avec votre deck.",
		es: "Mira las 7 primeras cartas de tu baraja. Puedes enseñar 1 carta de Partidario que encuentres entre ellas y ponerla en tu mano. Pon el resto de las cartas de nuevo en tu baraja y barájalas todas.",
		it: "Guarda le prime sette carte del tuo mazzo. Puoi mostrare una carta Aiuto presente tra esse e aggiungerla alle carte che hai in mano. Poi rimischia le altre carte nel tuo mazzo.",
		pt: "Olhe as 7 cartas de cima do seu baralho. Você poderá revelar 1 carta de Apoiador que encontrar lá e colocá-la na sua mão. Embaralhe as demais cartas de volta no seu baralho.",
		de: "Schau dir die obersten 7 Karten deines Decks an. Du kannst 1 Unterstützerkarte, die du dort findest, deinem Gegner zeigen und auf deine Hand nehmen. Mische die anderen Karten zurück in dein Deck. Du kannst während deines Zuges beliebig viele Itemkarten spielen."
	},

	trainerType: "Item",
	regulationMark: "D",

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 436964,
				tcgplayer: 208504,
				cardtrader: 129354
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 436964,
				tcgplayer: 208504,
				cardtrader: 129354
			}
		}
	],
}

export default card
