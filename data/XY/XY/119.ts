import { Card } from '../../../interfaces'
import Set from '../XY'

const card: Card = {
	name: {
		en: "Hard Charm",
		fr: "Grigri Protecteur",
		es: "Amuleto Resistente",
		it: "Forzamuleto",
		pt: "Encanto Severo",
		de: "Unverwüstliches Amulett"
	},

	illustrator: "5ban Graphics",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		fr: "Tous les dégâts infligés au Pokémon auquel cette carte est attachée par une attaque de votre adversaire sont réduits de 20 (après application de la Faiblesse et de la Résistance).",
		en: "Any damage done to the Pokémon this card is attached to by an opponent's attack is reduced by 20 (after applying Weakness and Resistance).",
		es: "Cualquier daño infligido al Pokémon al que esté unida esta carta por un ataque de tu rival se reduce en 20 (después de aplicar Debilidad y Resistencia).",
		it: "I danni inflitti al Pokémon a cui è assegnata questa carta da un attacco dell'avversario sono ridotti di 20, dopo aver applicato debolezza e resistenza.",
		pt: "Qualquer dano causado ao Pokémon ao qual esse card está ligado pelo ataque de um oponente será reduzido em 20 (após a aplicação de Fraqueza e Resistência).",
		de: "Lege 1 Pokémon-Ausrüstung an 1 deiner Pokémon an, an das noch keine Pokémon-Ausrüstung angelegt ist. Schaden, der dem Pokémon, an das diese Karte angelegt ist, durch einen gegnerischen Angriff zugefügt wird, wird um 20 Schadenspunkte reduziert (nachdem Schwäche und Resistenz verrechnet wurden). Du kannst während deines Zuges (vor deinem Angriff) beliebig viele Itemkarten spielen."
	},

	trainerType: "Tool",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 281456,
				tcgplayer: 86009
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 281456,
				tcgplayer: 86009
			}
		}
	]
}

export default card
