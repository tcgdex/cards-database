import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	description: {
		en: "Each has the ability to fool a large group of people simultaneously. They protect their lair with illusory scenery.",
		fr: "Ce Pokémon peut mystifier instantanément des foules d'êtres humains. Il protège son habitat en créant des illusions de paysages."
	},

	name: {
		en: "Zoroark",
		fr: "Zoroark",
		de: "Zoroark",
		es: "Zoroark",
		it: "Zoroark",
		'es-mx': "Zoroark",
		pt: "Zoroark"
	},

	illustrator: "Shiburingaru",
	rarity: "Common",
	category: "Pokemon",
	dexId: [571],
	hp: 120,
	types: ["Darkness"],
	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			en: "Nighttime Byway",
			fr: "Chemin de Traverse Nocturne",
			de: "Nächtlicher Schleichweg",
			es: "Desvío Nocturno",
			it: "Scorciatoia nell'Oscurità",
			'es-mx': "Atajo Nocturno",
			pt: "Atalho Noturno"
		},

		effect: {
			en: "As long as this Pokémon is on your Bench, your Active Pokémon's Retreat Cost is ColorlessColorless less.",
			fr: "Tant que ce Pokémon est sur votre Banc, le Coût de Retraite de votre Pokémon Actif est diminué de ColorlessColorless.",
			de: "Solange sich dieses Pokémon auf deiner Bank befindet, verringern sich die Rückzugskosten deines Aktiven Pokémon um ColorlessColorless.",
			es: "Mientras este Pokémon esté en tu Banca, el Coste de Retirada de tu Pokémon Activo es de ColorlessColorless menos.",
			it: "Fintanto che questo Pokémon è nella tua panchina, il costo di ritirata del tuo Pokémon attivo è ridotto di ColorlessColorless.",
			'es-mx': "Mientras este Pokémon esté en tu Banca, el Costo de Retirada de tu Pokémon Activo es de ColorlessColorless menos.",
			pt: "Enquanto este Pokémon estiver no seu Banco, o Custo de Recuo do seu Pokémon Ativo será ColorlessColorless a menos."
		}
	}],

	attacks: [{
		name: {
			en: "Slashing Claw",
			fr: "Griffe Taillante",
			de: "Schlitzende Klaue",
			es: "Garra Cuchillazo",
			it: "Artigli Laceranti",
			'es-mx': "Garra Cortante",
			pt: "Garra Cortadora"
		},

		damage: 90,
		cost: ["Darkness", "Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "J",
	evolveFrom: {
		en: "Zorua",
		de: "Zorua",
		fr: "Zorua",
		it: "Zorua",
		es: "Zorua",
		pt: "Zorua"
	},
	variants: [
		{
			type: "normal",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907703,
				tcgplayer: 716489,
				cardtrader: 406757
			}
		}
	],
}

export default card
