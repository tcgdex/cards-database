import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Counter Gain",
		fr: "Rattrape-Riposte",
		es: "Alcance Contraataque",
		'es-mx': "Ganancia de Contraataque",
		de: "Kontergewinn",
		it: "Contrappeso",
		pt: "Contra-ataque de Alcance"
	},

	illustrator: "Toyste Beach",
	rarity: "Common",
	category: "Trainer",

	effect: {
		en: "If you have more Prize cards remaining than your opponent, attacks used by the Pokémon this card is attached to cost {C} less.",
		fr: "S’il vous reste plus de cartes Récompense qu’à votre adversaire, les attaques utilisées par le Pokémon auquel cette carte est attachée coûtent {C} de moins.",
		es: "Si te quedan más cartas de Premio que a tu rival, los ataques usados por el Pokémon al que esté unida esta carta cuestan {C} menos.",
		'es-mx': "Si te quedan más cartas de Premio que a tu rival, los ataques usados por el Pokémon al que esté unida esta carta cuestan {C} menos.",
		de: "Wenn du mehr verbleibende Preiskarten hast als dein Gegner, verringern sich die Kosten der eingesetzten Attacken von dem Pokémon, an das diese Karte angelegt ist, um {C}.",
		it: "Se hai più carte Premio rimanenti del tuo avversario, il costo degli attacchi usati dal Pokémon a cui è assegnata questa carta è ridotto di {C}.",
		pt: "Se você tiver mais cartas de Prêmio restantes do que seu oponente, os ataques usados pelo Pokémon ao qual esta carta está ligada custarão {C} a menos."
	},

	trainerType: "Tool",
	regulationMark: "H",

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869797,
			tcgplayer: 675998,
			cardtrader: 370824
		}
	},
	{
		type: "reverse",
		thirdParty: {
			cardmarket: 869797,
			tcgplayer: 675998,
			cardtrader: 370824
		}
	},
],
}

export default card