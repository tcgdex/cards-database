import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	name: {
		en: "Ultra Ball",
		fr: "Hyper Ball",
		de: "Hyperball",
		es: "Ultra Ball",
		it: "Ultra Ball",
		'es-mx': "Ultrabola",
		pt: "Ultra Bola"
	},

	illustrator: "Yuka Morii",
	rarity: "Common",
	category: "Trainer",
	effect: {
		pt: "Você só pode usar esta carta se descartar outras 2 cartas da sua mão.Procure por um Pokémon no seu baralho, revele-o e coloque-o na sua mão. Em seguida, embaralhe o seu baralho.",
		en: "You can use this card only if you discard 2 other cards from your hand.Search your deck for a Pokémon, reveal it, and put it into your hand. Then, shuffle your deck.",
		de: "Du kannst diese Karte nur einsetzen, wenn du 2 andere Karten aus deiner Hand auf deinen Ablagestapel legst.Durchsuche dein Deck nach 1 Pokémon, zeige es deinem Gegner und nimm es auf deine Hand. Mische anschließend dein Deck.",
		fr: "Vous ne pouvez utiliser cette carte que si vous défaussez 2 autres cartes de votre main.Cherchez dans votre deck un Pokémon, montrez-le, puis ajoutez-le à votre main. Mélangez ensuite votre deck.",
		it: "Puoi usare questa carta solo se scarti altre due carte che hai in mano.Cerca nel tuo mazzo un Pokémon, mostralo e aggiungilo alle carte che hai in mano. Poi rimischia il tuo mazzo.",
		es: "Puedes usar esta carta solo si descartas otras 2 cartas de tu mano.Busca en tu baraja 1 Pokémon, enséñalo y ponlo en tu mano. Después, baraja las cartas de tu baraja."
	},

	trainerType: "Item",
	regulationMark: "I",
	variants: [
		{
			type: "normal",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907735,
				tcgplayer: 716517,
				cardtrader: 406789
			}
		}
	],
}

export default card
