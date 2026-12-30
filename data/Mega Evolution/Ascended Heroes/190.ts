import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Iris's Fighting Spirit",
		fr: "Esprit Combatif d'Iris",
		es: "Espíritu de Lucha de Iris",
		'es-mx': "Espíritu de Pelea de Iris",
		de: "Lilias Kampfgeist",
		it: "Spirito Combattivo di Iris",
		pt: "Espírito de Luta da Iris"
	},

	illustrator: "yuu",
	rarity: "Uncommon",
	category: "Trainer",

	effect: {
		en: "You can use this card only if you discard another card from your hand.Draw cards until you have 6 cards in your hand.",
		fr: "Vous ne pouvez utiliser cette carte que si vous défaussez une autre carte de votre main.Piochez des cartes jusqu’à en avoir 6 en main.",
		es: "Puedes usar esta carta solo si descartas otra carta de tu mano.Roba cartas hasta que tengas 6 cartas en tu mano.",
		'es-mx': "Solo puedes usar esta carta si descartas otra carta de tu mano.\n\nRoba cartas hasta que tengas 6 cartas en tu mano.",
		de: "Du kannst diese Karte nur einsetzen, wenn du noch 1 andere Karte aus deiner Hand auf deinen Ablagestapel legst.Ziehe so lange Karten, bis du 6 Karten auf deiner Hand hast.",
		it: "Puoi usare questa carta solo se scarti un’altra carta che hai in mano.Pesca fino ad avere sei carte in mano.",
		pt: "Você só pode usar esta carta se descartar outra carta da sua mão.Compre cartas até ter 6 cartas na sua mão."
	},

	trainerType: "Supporter",
	regulationMark: "I",

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869801,
			tcgplayer: 676002,
			cardtrader: 370828
		}
	},
	{
		type: "reverse",
		thirdParty: {
			cardmarket: 869801,
			tcgplayer: 676002,
			cardtrader: 370828
		}
	},
],
}

export default card