import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	name: {
		en: "Greninja ex",
		fr: "Amphinobi-ex",
		de: "Quajutsu-ex",
		es: "Greninja ex",
		it: "Greninja-ex",
		'es-mx': "Greninja ex",
		pt: "Greninja ex"
	},

	illustrator: "GIDORA",
	rarity: "Special illustration rare",
	category: "Pokemon",
	dexId: [658],

	cameoDexIds: [25, 133, 314, 448],

	hp: 300,
	types: ["Water"],
	stage: "Stage2",
	suffix: "ex",

	attacks: [{
		name: {
			en: "Stealthy Slash",
			fr: "Tranche Furtive",
			de: "Tarnschlitzer",
			es: "Tajo Sigiloso",
			it: "Lacerazione Furtiva",
			'es-mx': "Cuchillada Sigilosa",
			pt: "Talho Furtivo"
		},

		effect: {
			en: "This attack does 30 damage to 1 of your opponent’s Pokémon for each damage counter on that Pokémon. (Don’t apply Weakness and Resistance for Benched Pokémon.)",
			fr: "Cette attaque inflige 30 dégâts à l’un des Pokémon de votre adversaire pour chaque marqueur de dégâts sur ce Pokémon-là. (N’appliquez ni la Faiblesse ni la Résistance aux Pokémon de Banc.)",
			de: "Diese Attacke fügt 1 Pokémon deines Gegners für jede Schadensmarke auf jenem Pokémon 30 Schadenspunkte zu. (Wende Schwäche und Resistenz bei Pokémon auf der Bank nicht an.)",
			es: "Este ataque hace 30 puntos de daño a uno de los Pokémon de tu rival por cada contador de daño en ese Pokémon. (No apliques Debilidad y Resistencia a los Pokémon en Banca).",
			it: "Questo attacco infligge 30 danni a uno dei Pokémon del tuo avversario per ogni segnalino danno presente su quel Pokémon. Non applicare debolezza e resistenza ai Pokémon in panchina.",
			'es-mx': "Este ataque hace 30 puntos de daño a 1 de los Pokémon de tu rival por cada contador de daño en ese Pokémon. <em>(No apliques Debilidad y Resistencia a los Pokémon en Banca).</em>",
			pt: "Este ataque causa 30 pontos de dano a 1 dos Pokémon do seu oponente para cada contador de dano naquele Pokémon. (Não aplique Fraqueza e Resistência aos Pokémon no Banco.)"
		},

		cost: ["Water"]
	}, {
		name: {
			en: "Aqua Edge",
			fr: "Aqua-Dague",
			de: "Aquaschneide",
			es: "Filo Agua",
			it: "Acquataglio",
			'es-mx': "Filo Acuático",
			pt: "Aqua Gume"
		},

		damage: 160,
		cost: ["Water", "Water"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "J",
	evolveFrom: {
		en: "Frogadier",
		de: "Amphizel",
		fr: "Croâporal",
		it: "Frogadier",
		es: "Frogadier",
		pt: "Frogadier"
	},
	variants: [
		{
			type: "holo",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907755,
				tcgplayer: 716230,
				cardtrader: 406809
			}
		}
	],
}

export default card
