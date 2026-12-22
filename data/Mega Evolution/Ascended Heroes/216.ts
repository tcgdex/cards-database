import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Prism Energy",
		fr: "Énergie Prisme",
		es: "Energía Prisma",
		'es-mx': "Energía Prisma",
		de: "Prisma-Energie",
		it: "Energia Prisma",
		pt: "Energia de Prisma"
	},

	rarity: "Uncommon",
	category: "Energy",

	effect: {
		en: "As long as this card is attached to a Pokémon, it provides {C} Energy.If this card is attached to a Basic Pokémon, this card provides every type of Energy but provides only 1 Energy at a time.",
		fr: "Tant que cette carte est attachée à un Pokémon, elle fournit une Énergie {C}.Si cette carte est attachée à un Pokémon de base, elle fournit tout type d’Énergie, mais seulement une Énergie à la fois.",
		es: "Mientras esta carta esté unida a un Pokémon, proporciona 1 Energía {C}.Si esta carta está unida a un Pokémon Básico, esta carta proporciona cualquier tipo de Energía, pero proporciona solo una Energía a la vez.",
		'es-mx': "Mientras esta carta esté unida a un Pokémon, proporciona Energía {C}.\n\nSi esta carta está unida a un Pokémon Básico, esta carta proporciona todos los tipos de Energía, pero proporciona solo 1 Energía a la vez.",
		de: "Solange diese Karte an ein Pokémon angelegt ist, liefert sie {C}-Energie.Wenn diese Karte an ein Basis-Pokémon angelegt ist, liefert diese Karte jeden Energietyp, aber immer nur 1 Energie.",
		it: "Fintanto che questa carta è assegnata a un Pokémon, fornisce Energia {C}.Se questa carta è assegnata a un Pokémon Base, fornisce un’Energia di qualsiasi tipo, ma solo una alla volta.",
		pt: "Enquanto esta carta estiver ligada a um Pokémon, ela fornecerá Energia {C}.Se esta carta estiver ligada a um Pokémon Básico, esta carta fornecerá todo tipo de Energia, mas fornecerá 1 Energia por vez."
	},

	energyType: "Special",
	regulationMark: "I",
	illustrator: "5ban Graphics",
	types: [],

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869827,
			tcgplayer: 676028,
			cardtrader: 370854
		}
	},
	{
		type: "reverse",
		thirdParty: {
			cardmarket: 869827,
			tcgplayer: 676028,
			cardtrader: 370854
		}
	},
],
}

export default card