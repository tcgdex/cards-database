import { Card } from '../../../interfaces'
import Set from '../Arceus'

const card: Card = {
	name: {
		en: "Old Amber",
		de: "Altbernstein",
		it: "Ambra Antica",
		es: "Ámbar Viejo"
	},

	illustrator: "Ryo Ueda",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	cameoDexIds: [142],

	effect: {
		en: "Play Old Amber as if it were a Colorless Basic Pokémon. (Old Amber counts as a Trainer card as well, but if Old Amber is Knocked Out, this counts as a Knocked Out Pokémon.) Old Amber can't be affected by any Special Conditions and can't retreat. At any time during your turn before your attack, you may discard Old Amber from play. (This doesn't count as a Knocked Out Pokémon.)",
		de: "Spiele Altbernstein wie ein {C}-Basis-Pokémon. (Altbernstein zählt gleichzeitig als Trainerkarte, aber wenn Altbernstein kampfunfähig wird, zählt es als kampfunfähiges Pokémon.) Altbernstein kann nicht von Speziellen Zuständen betroffen werden und sich nicht zurückziehen. In deinem Zug (vor deinem Angriff) kannst du Altbernstein auf deinen Ablagestapel legen. (Dies zählt nicht als kampfunfähig gemachtes Pokémon.)"
	},

	trainerType: "Item",

	abilities: [{
		type: 'Poke-BODY',
		name: {
			en: "Hard Amber",
			de: "Gehärteter Bernstein"
		},

		effect: {
			en: "As long as Old Amber is on your Bench, prevent all damage done to Old Amber by attacks (both yours and your opponent's).",
			de: "Solange sich Altbernstein auf deiner Bank befindet, verhindere allen Schaden, der Altbernstein durch Angriffe von Pokémon (deinen oder denen deines Gegners) zugefügt würde."
		}
	}],
	hp: 50,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 87849,
				cardmarket: 278961,
				cardtrader: 125862
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 278961,
				tcgplayer: 87849,
				cardtrader: 125862
			}
		},
	],

	retreat: 0
}

export default card
