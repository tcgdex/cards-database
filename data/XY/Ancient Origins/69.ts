import { Card } from '../../../interfaces'
import Set from '../Ancient Origins'

const card: Card = {
	name: {
		en: "Ace Trainer",
		fr: "Top Dresseur",
		es: "Entrenadores Guays",
		it: "Fantallenatori",
		pt: "Treinador Ás",
		de: "Ass-Trainer"
	},

	illustrator: "Ken Sugimori",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		fr: "Vous pouvez jouer cette carte seulement s'il vous reste plus de cartes Récompense que votre adversaire.\n\nChaque joueur mélange sa main avec son deck. Ensuite, piochez 6 cartes. Votre adversaire pioche 3 cartes.",
		en: "You can play this card only if you have more Prize cards left than your opponent.\n\nEach player shuffles his or her hand into his or her deck. Then, draw 6 cards. Your opponent draws 3 cards.",
		es: "Puedes jugar esta carta solo si te quedan más cartas de Premio que a tu rival.\n\nLos jugadores ponen las cartas de su mano en su baraja y las barajan todas. Después, roba 6 cartas. Tu rival roba 3 cartas.",
		it: "Puoi giocare questa carta solo se hai più carte Premio del tuo avversario.\n\nOgni giocatore rimischia le carte che ha in mano nel proprio mazzo. Quindi, tu peschi sei carte. Il tuo avversario pesca tre carte.",
		pt: "Você só poderá usar este card se tiver mais cards de Prêmio restantes que o seu oponente.\n\nCada jogador embaralha a mão que tiver no próprio deck. Em seguida, compre 6 cards. O seu oponente compra 3 cards.",
		de: "Du kannst diese Karte nur dann spielen, wenn du mehr Preiskarten übrig hast als dein Gegner.\n\nJeder Spieler mischt seine Hand zurück in sein Deck. Ziehe anschließend 6 Karten. Dein Gegner zieht 3 Karten."
	},

	trainerType: "Supporter",
	variants: [
		{
			type: "normal"
		},
		{
			type: "normal",
			stamp: ["ace-trainer"],
			thirdParty: {
				cardmarket: 284250,
				tcgplayer: 101491,
				cardtrader: 109973
			}
		},
		{
			type: "reverse",
			stamp: ["ace-trainer"],
			thirdParty: {
				cardmarket: 284250,
				tcgplayer: 101491,
				cardtrader: 109973
			}
		}
	],
}

export default card
