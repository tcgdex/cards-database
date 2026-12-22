import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Dome Fossil",
		de: "Domfossil",
		it: "Domofossile",
		es: "Fósil Domo"
	},

	illustrator: "Ryo Ueda",
	rarity: "Common",
	category: "Trainer",
	set: Set,

	cameoDexIds: [140],

	effect: {
		en: "Play Dome Fossil as if it were a Colorless Basic Pokémon. (Dome Fossil counts as a Trainer card as well, but if Dome Fossil is Knocked Out, this counts as a Knocked Out Pokémon.) Dome Fossil can't be affected by any Special Conditions and can't retreat. At any time during your turn before your attack, you may discard Dome Fossil from play. (This doesn't count as a Knocked Out Pokémon.)",
		de: "Spiele Domfossil wie ein {C}-Basis-Pokémon. (Domfossil zählt gleichzeitig als Trainerkarte, aber wenn Domfossil kampfunfähig wird, zählt es als kampfunfähiges Pokémon.) Domfossil kann nicht von Speziellen Zuständen betroffen werden und sich nicht zurückziehen. In deinem Zug (vor deinem Angriff) kannst du Domfossil auf deinen Ablagestapel legen. (Dies zählt nicht als kampfunfähig gemachtes Pokémon.)"
	},

	abilities: [
		{
			type: "Poke-BODY",
			name: {
				en: "Rock Reaction",
				de: "Fels-Reaktion"
			},
			effect: {
				en: "When you attach a Fighting Energy card from your hand to Dome Fossil (excluding effects of attacks or Poké-Powers), search your deck for a card that evolves from Dome Fossil and put it onto Dome Fossil (this counts as evolving Dome Fossil). Shuffle your deck afterward.",
				de: "Wenn du 1 -Energiekarte von deiner Hand an Domfossil anlegst (ausgenommen durch Effekte von Angriffen oder Poké-Powern), durchsuche dein Deck nach einer Karte, die sich aus Domfossil entwickelt, und lege diese auf Domfossil (dies zählt als Entwickeln von Domfossil). Mische dein Deck danach"
			}
		},
	],
	trainerType: "Item",

	hp: 50,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 84869,
				cardmarket: 278964,
				cardtrader: 125868
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278964,
				tcgplayer: 84869,
				cardtrader: 125868
			}
		},
	],

	retreat: 0
}

export default card
