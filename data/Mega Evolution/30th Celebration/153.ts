import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	name: {
		en: "Sylveon ex",
		fr: "Nymphali-ex",
		de: "Feelinara-ex",
		es: "Sylveon ex",
		it: "Sylveon-ex",
		'es-mx': "Sylveon ex",
		pt: "Sylveon ex"
	},

	illustrator: "You Iribi",
	rarity: "Special illustration rare",
	category: "Pokemon",
	dexId: [700],
	hp: 270,
	types: ["Psychic"],
	stage: "Stage1",
	suffix: "ex",

	attacks: [{
		name: {
			en: "Colorful Harmony",
			fr: "Harmonie Colorée",
			de: "Bunte Harmonie",
			es: "Armonía Colorida",
			it: "Armonia Variopinta",
			'es-mx': "Armonía Colorida",
			pt: "Harmonia Colorida"
		},

		effect: {
			en: "This attack does 50 damage for each type of Basic Energy attached to all of your Pokémon.",
			fr: "Cette attaque inflige 50 dégâts pour chaque type d'Énergie de base attachée à tous vos Pokémon.",
			de: "Diese Attacke fügt für jeden an alle deine Pokémon angelegten Basis-Energietyp 50 Schadenspunkte zu.",
			es: "Este ataque hace 50 puntos de daño por cada tipo de Energía Básica unida a todos tus Pokémon.",
			it: "Questo attacco infligge 50 danni per ogni tipo di Energia base assegnata ai tuoi Pokémon.",
			'es-mx': "Este ataque hace 50 puntos de daño por cada tipo de Energía Básica unida a todos tus Pokémon.",
			pt: "Este ataque causa 50 pontos de dano para cada tipo de Energia Básica ligada a todos os seus Pokémon."
		},

		damage: "50×",
		cost: ["Psychic", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "J",
	evolveFrom: {
		en: "Eevee",
		de: "Evoli",
		fr: "Évoli",
		it: "Eevee",
		es: "Eevee",
		pt: "Eevee"
	},
	variants: [
		{
			type: "holo",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907758,
				tcgplayer: 716231,
				cardtrader: 406814
			}
		}
	],
}

export default card
