import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Cynthia's Spiritomb",
		fr: "Spiritomb de Cynthia",
		es: "Spiritomb de Cintia",
		'es-mx': "Spiritomb de Cynthia",
		de: "Cynthias Kryppuk",
		it: "Spiritomb di Camilla",
		pt: "Spiritomb da Cíntia"
	},

	illustrator: "satoma",
	rarity: "Uncommon",
	category: "Pokemon",
	dexId: [442],
	hp: 70,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [{
		cost: ["Colorless"],

		name: {
			en: "Raging Curse",
			fr: "Malédiction Furieuse",
			es: "Maldición Furiosa",
			'es-mx': "Maldición Iracunda",
			de: "Wütender Fluch",
			it: "Maledizione Furiosa",
			pt: "Maldição Devastadora"
		},

		effect: {
			en: "This attack does 10 damage for each damage counter on all of your Benched Cynthia's Pokémon. This attack's damage isn't affected by Weakness.",
			fr: "Cette attaque inflige 10 dégâts pour chaque marqueur de dégâts sur tous vos Pokémon de Cynthia de Banc. Les dégâts de cette attaque ne sont pas affectés par la Faiblesse.",
			es: "Este ataque hace 10 puntos de daño por cada contador de daño en cada uno de tus Pokémon de Cintia en Banca. El daño de este ataque no se ve afectado por Debilidad.",
			'es-mx': "Este ataque hace 10 puntos de daño por cada contador de daño en cada uno de tus Pokémon de Cynthia en Banca. El daño de este ataque no se ve afectado por Debilidad.",
			de: "Diese Attacke fügt für jede Schadensmarke auf allen Cynthias Pokémon auf deiner Bank 10 Schadenspunkte zu. Der Schaden dieser Attacke wird durch Schwäche nicht verändert.",
			it: "Questo attacco infligge 10 danni per ogni segnalino danno presente sui tuoi Pokémon di Camilla in panchina. I danni di questo attacco non sono influenzati dalla debolezza.",
			pt: "Este ataque causa 10 pontos de dano para cada contador de dano em todos os seus Pokémon da Cíntia no Banco. O dano deste ataque não é afetado por Fraqueza."
		},

		damage: "10×"
	}],

	weaknesses: [
		{
			type: "Grass",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "I",

	description: {
		en: "Its constant mischief and misdeeds resulted in it being bound to an Odd Keystone by a mysterious spell.",
		fr: "Son mauvais comportement lui a valu d'être enchaîné à une Clé de Voûte par un mystérieux sortilège.",
		de: "Aufgrund seiner ständigen Untaten wurde es mit mysteriösen Künsten an einen Spiritkern gebunden."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869744,
			tcgplayer: 675945,
			cardtrader: 370771
		}
	},
	{
		type: "reverse",
		foil: "pokeball",
		thirdParty: {
			cardmarket: 870348,
			tcgplayer: 676958,
			cardtrader: 371049
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870347,
			tcgplayer: 677098,
			cardtrader: 371190
		}
	},
],
}

export default card
