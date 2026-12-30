import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Galarian Obstagoon",
		fr: "Ixon de Galar",
		es: "Obstagoon de Galar",
		'es-mx': "Obstagoon de Galar",
		de: "Galar-Barrikadax",
		it: "Obstagoon di Galar",
		pt: "Obstagoon de Galar"
	},

	evolveFrom: {
		en: "Galarian Linoone",
		fr: "Linéon de Galar",
		es: "Linoone de Galar",
		'es-mx': "Linoone de Galar",
		de: "Galar-Geradaks",
		it: "Linoone di Galar",
		pt: "Linoone de Galar",
	},

	illustrator: "Dsuke",
	rarity: "Uncommon",
	category: "Pokemon",
	dexId: [862],
	hp: 170,
	types: ["Darkness"],
	stage: "Stage2",

	attacks: [{
		cost: ["Darkness", "Colorless"],

		name: {
			en: "Scarring Shout",
			fr: "Cri Meurtrissant",
			es: "Grito Cicatriz",
			'es-mx': "Grito Desgarrador",
			de: "Marternder Schrei",
			it: "Urlosfregio",
			pt: "Grito Grosseirão"
		},

		effect: {
			en: "This attack does 70 damage for each damage counter on your opponent's Active Pokémon.",
			fr: "Cette attaque inflige 70 dégâts pour chaque marqueur de dégâts sur le Pokémon Actif de votre adversaire.",
			es: "Este ataque hace 70 puntos de daño por cada contador de daño en el Pokémon Activo de tu rival.",
			'es-mx': "Este ataque hace 70 puntos de daño por cada contador de daño en el Pokémon Activo de tu rival.",
			de: "Diese Attacke fügt für jede Schadensmarke auf dem Aktiven Pokémon deines Gegners 70 Schadenspunkte zu.",
			it: "Questo attacco infligge 70 danni per ogni segnalino danno presente sul Pokémon attivo del tuo avversario.",
			pt: "Este ataque causa 70 pontos de dano para cada contador de dano no Pokémon Ativo do seu oponente."
		},

		damage: "70×"
	}, {
		cost: ["Darkness", "Colorless", "Colorless"],

		name: {
			en: "Punk Smash",
			fr: "Broiement Punk",
			es: "Golpe Punki",
			'es-mx': "Golpazo Punk",
			de: "Punk Smash",
			it: "Colpo Punk",
			pt: "Esmagada Punk"
		},

		effect: {
			en: "Discard an Energy from this Pokémon.",
			fr: "Défaussez une Énergie de ce Pokémon.",
			es: "Descarta 1 Energía de este Pokémon.",
			'es-mx': "Descarta 1 Energía de este Pokémon.",
			de: "Lege 1 Energie von diesem Pokémon auf deinen Ablagestapel.",
			it: "Scarta un'Energia da questo Pokémon.",
			pt: "Descarte uma Energia deste Pokémon."
		},

		damage: 160
	}],

	weaknesses: [
		{
			type: "Grass",
			value: "×2",
		},
	],
	retreat: 2,
	regulationMark: "I",

	description: {
		en: "Its voice is staggering in volume. Obstagoon has a tendency to take on a threatening posture and shout—this move is known as Obstruct.",
		fr: "Il possède une puissance vocale remarquable. On appelle Blocage sa technique qui consiste à intimider l'ennemi avec son cri guttural.",
		de: "Es verfügt über eine beeindruckende Stimmkraft. Sein von Schreien begleitetes Drohverhalten nennt man auch „Abblocker“."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869743,
			tcgplayer: 675944,
			cardtrader: 370770
		}
	},
	{
		type: "reverse",
		foil: "duskball",
		thirdParty: {
			cardmarket: 870346,
			tcgplayer: 676957,
			cardtrader: 371048
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870345,
			tcgplayer: 677097,
			cardtrader: 371189
		}
	},
],
}

export default card
