import { Card } from '../../../interfaces'
import Set from '../Ancient Origins'

const card: Card = {
	name: {
		en: "Flash Energy",
		fr: "Énergie Flash",
		es: "Energía Destello",
		it: "Energia Flash",
		pt: "Energia Lampejante",
		de: "Blitz-Energie"
	},

	illustrator: "5ban Graphics",
	rarity: "Uncommon",
	category: "Energy",
	set: Set,

	effect: {
		fr: "Cette carte ne peut être attachée qu'à un Pokémon Lightning. Cette carte ne fournit de l'Énergie Lightning que pendant qu'elle est attachée à un Pokémon Lightning.\n\nLe Pokémon Lightning auquel cette carte est attachée n'a pas de Faiblesse.\n\n(Si cette carte est attachée à autre chose qu'un Pokémon Lightning, défaussez cette carte.)",
		en: "This card can only be attached to Lightning Pokémon. This card provides Lightning Energy only while this card is attached to a Lightning Pokémon.\n\nThe Lightning Pokémon this card is attached to has no Weakness.\n\n(If this card is attached to anything other than a Lightning Pokémon, discard this card.)",
		es: "Esta carta solo puede unirse a Pokémon Lightning. Esta carta proporciona Energía Lightning solo mientras esta carta esté unida a un Pokémon Lightning.\n\nEl Pokémon Lightning al que esta carta esté unida no tiene ninguna Debilidad.\n\n(Si esta carta está unida a cualquier otra carta que no sea un Pokémon Lightning, descarta esta carta).",
		it: "Questa carta può essere assegnata solo a Pokémon Lightning e fornisce Energia Lightning solo quando è assegnata a uno di essi.\n\nIl Pokémon Lightning a cui è assegnata questa carta non ha debolezza.\n\nScarta questa carta se è assegnata a un Pokémon che non è un Pokémon Lightning.",
		pt: "Este card só pode ser ligado ao Pokémon Lightning. Este card fornece Energia Lightning somente quando está ligado a um Pokémon Lightning.\n\nO Pokémon Lightning ao qual este card está ligado não tem Fraqueza.\n\n(Se este card estiver ligado a outra coisa que não seja um Pokémon Lightning, descarte-o).",
		de: "Diese Karte kann nur an Lightning-Pokémon angelegt werden. Diese Karte liefert nur dann Lightning-Energie, wenn sie an ein Lightning-Pokémon angelegt ist.\n\nDas Lightning-Pokémon, an das diese Karte angelegt ist, hat keine Schwäche.\n\n(Lege diese Karte auf deinen Ablagestapel, wenn sie an eine andere Karte als ein Lightning-Pokémon angelegt ist.)"
	},

	energyType: "Special",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 284264,
				tcgplayer: 101505,
				cardtrader: 110001
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 284264,
				tcgplayer: 101505,
				cardtrader: 110001
			}
		}
	],
}

export default card
