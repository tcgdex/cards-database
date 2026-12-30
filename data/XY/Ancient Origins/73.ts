import { Card } from '../../../interfaces'
import Set from '../Ancient Origins'

const card: Card = {
	name: {
		en: "Faded Town",
		fr: "Ville Abandonnée",
		es: "Pueblo Deslucido",
		it: "Città Deserta",
		pt: "Cidade Desvanecida",
		de: "Verblasstes Dorf"
	},

	illustrator: "Ryo Ueda",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		fr: "N'importe quand entre chaque tour, placez 2 marqueurs de dégâts sur chacun des Pokémon Méga-Évolution.",
		en: "At any time between turns, put 2 damage counters on each Mega Evolution Pokémon.",
		es: "En cualquier momento entre turnos, pon 2 contadores de daño en cada Pokémon Megaevolución.",
		it: "Tra un turno e l'altro, in qualsiasi momento, metti due segnalini danno su ciascun Pokémon Megaevoluzione.",
		pt: "A qualquer momento entre as vezes de jogar, coloque 2 contadores de danos em cada um dos Pokémon Megaevolução.",
		de: "Lege zu einem beliebigen Zeitpunkt zwischen den Zügen 2 Schadensmarken auf jedes Mega-Entwicklungs-Pokémon."
	},

	trainerType: "Stadium",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 284254,
				tcgplayer: 101495,
				cardtrader: 109981
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 284254,
				tcgplayer: 101495,
				cardtrader: 109981
			}
		}
	],
}

export default card
