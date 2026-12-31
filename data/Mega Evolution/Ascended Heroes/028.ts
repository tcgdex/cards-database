import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Camerupt",
		fr: "Camérupt",
		es: "Camerupt",
		'es-mx': "Camerupt",
		de: "Camerupt",
		it: "Camerupt",
		pt: "Camerupt"
	},

	evolveFrom: {
		en: "Numel",
		fr: "Chamallot",
		es: "Numel",
		'es-mx': "Numel",
		de: "Camaub",
		it: "Numel",
		pt: "Numel",
	},

	illustrator: "Minahamu",
	rarity: "Uncommon",
	category: "Pokemon",
	dexId: [323],
	hp: 140,
	types: ["Fire"],
	stage: "Stage1",

	attacks: [{
		cost: ["Fire"],

		name: {
			en: "Roasting Burn",
			fr: "Brûlure Roussie",
			es: "Quemadura Abrasadora",
			'es-mx': "Quemadura Abrasadora",
			de: "Bratendes Brennen",
			it: "Ustione Rovente",
			pt: "Torrefação Ardente"
		},

		effect: {
			en: "If your opponent's Active Pokémon isn't Burned, this attack does nothing.",
			fr: "Si le Pokémon Actif de votre adversaire n'est pas Brûlé, cette attaque ne fait rien.",
			es: "Si el Pokémon Activo de tu rival no está Quemado, este ataque no hace nada.",
			'es-mx': "Si el Pokémon Activo de tu rival no está Quemado, este ataque no hace nada.",
			de: "Wenn das Aktive Pokémon deines Gegners nicht verbrannt ist, hat diese Attacke keine Auswirkungen.",
			it: "Se il Pokémon attivo del tuo avversario non è bruciato, questo attacco non ha effetto.",
			pt: "Se o Pokémon Ativo do seu oponente não estiver Queimado, este ataque não fará nada."
		},

		damage: 110
	}, {
		cost: ["Fire", "Colorless", "Colorless", "Colorless"],

		name: {
			en: "Power Stomp",
			fr: "Piétinement Puissant",
			es: "Pisotón Vigoroso",
			'es-mx': "Pisotón Poderoso",
			de: "Kraftstampfer",
			it: "Forzapestone",
			pt: "Pisoteada Poderosa"
		},

		effect: {
			en: "Discard 2 Energy from this Pokémon.",
			fr: "Défaussez 2 Énergies de ce Pokémon.",
			es: "Descarta 2 Energías de este Pokémon.",
			'es-mx': "Descarta 2 Energías de este Pokémon.",
			de: "Lege 2 Energien von diesem Pokémon auf deinen Ablagestapel.",
			it: "Scarta due Energie da questo Pokémon.",
			pt: "Descarte 2 Energias deste Pokémon."
		},

		damage: 170
	}],

	weaknesses: [
		{
			type: "Water",
			value: "×2",
		},
	],
	retreat: 3,
	regulationMark: "I",

	description: {
		en: "The volcanoes on its back have a major eruption every 10 years--or whenever it becomes really angry.",
		fr: "Les volcans sur son dos entrent en éruption tous les dix ans ou chaque fois qu'il se met en colère.",
		de: "Alle zehn Jahre kommt es zu einer großen Eruption der Vulkanhöcker auf seinem Rücken. Sie brechen auch aus, wenn es sehr wütend ist."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869639,
			tcgplayer: 675840,
			cardtrader: 370666
		}
	},
	{
		type: "reverse",
		foil: "quickball",
		thirdParty: {
			cardmarket: 870182,
			tcgplayer: 676875,
			cardtrader: 370965
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870181,
			tcgplayer: 677015,
			cardtrader: 371106
		}
	},
],
}

export default card
