import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	name: {
		en: "Mewtwo ex",
		fr: "Mewtwo-ex",
		de: "Mewtu-ex",
		es: "Mewtwo ex",
		it: "Mewtwo-ex",
		'es-mx': "Mewtwo ex",
		pt: "Mewtwo ex"
	},

	illustrator: "Yano Keiji",
	rarity: "Special illustration rare",
	category: "Pokemon",
	dexId: [150],
	hp: 230,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "ex",

	attacks: [{
		name: {
			en: "Photon Bullets",
			fr: "Projectiles Photons",
			de: "Photonenkugeln",
			es: "Balas Fotónicas",
			it: "Dardi Fotonici",
			'es-mx': "Balas Fotónicas",
			pt: "Projéteis de Fótons"
		},

		effect: {
			en: "This attack does 50 damage to each of your opponent’s Pokémon ex. (Don’t apply Weakness and Resistance for Benched Pokémon.)",
			fr: "Cette attaque inflige 50 dégâts à chacun des Pokémon-ex de votre adversaire. (N’appliquez ni la Faiblesse ni la Résistance aux Pokémon de Banc.)",
			de: "Diese Attacke fügt jedem Pokémon-ex deines Gegners 50 Schadenspunkte zu. (Wende Schwäche und Resistenz bei Pokémon auf der Bank nicht an.)",
			es: "Este ataque hace 50 puntos de daño a cada uno de los Pokémon ex de tu rival. (No apliques Debilidad y Resistencia a los Pokémon en Banca).",
			it: "Questo attacco infligge 50 danni a ciascuno dei Pokémon-ex del tuo avversario. Non applicare debolezza e resistenza ai Pokémon in panchina.",
			'es-mx': "Este ataque hace 50 puntos de daño a cada uno de los Pokémon <em>ex</em> de tu rival. <em>(No apliques Debilidad y Resistencia a los Pokémon en Banca).</em>",
			pt: "Este ataque causa 50 pontos de dano a cada um dos Pokémon ex do seu oponente. (Não aplique Fraqueza e Resistência aos Pokémon no Banco.)"
		},

		cost: ["Psychic", "Psychic"]
	}, {
		name: {
			en: "Psychic Powers",
			fr: "Pouvoirs Psychiques",
			de: "Psychokräfte",
			es: "Poderes Psíquicos",
			it: "Psicopoteri",
			'es-mx': "Poderes Psíquicos",
			pt: "Potência Psíquica"
		},

		effect: {
			en: "During your next turn, this Pokémon can't use attacks.",
			fr: "Pendant votre prochain tour, ce Pokémon ne peut pas utiliser d'attaques.",
			de: "Während deines nächsten Zuges kann dieses Pokémon keine Attacken einsetzen.",
			es: "Durante tu próximo turno, este Pokémon no puede usar ataques.",
			it: "Durante il tuo prossimo turno, questo Pokémon non può usare attacchi.",
			'es-mx': "Durante tu próximo turno, este Pokémon no puede usar ataques.",
			pt: "Durante o seu próximo turno, este Pokémon não poderá usar ataques."
		},

		damage: 230,
		cost: ["Psychic", "Psychic", "Psychic"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "J",
	variants: [
		{
			type: "holo",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 908353,
				tcgplayer: 717603,
				cardtrader: 406812
			}
		}
	],
}

export default card
