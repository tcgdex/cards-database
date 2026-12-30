import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Spectrier",
		fr: "Spectreval",
		es: "Spectrier",
		'es-mx': "Spectrier",
		de: "Phantoross",
		it: "Spectrier",
		pt: "Spectrier"
	},

	illustrator: "Taiga Kasai",
	rarity: "Rare",
	category: "Pokemon",
	dexId: [897],
	hp: 120,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [{
		cost: ["Psychic"],

		name: {
			en: "Spooky Shot",
			fr: "Tir Effrayant",
			es: "Disparo Embrujado",
			'es-mx': "Disparo Espeluznante",
			de: "Spukschuss",
			it: "Colpomistero",
			pt: "Tiro Assustador"
		},

		damage: 30
	}, {
		cost: ["Psychic", "Psychic", "Colorless"],

		name: {
			en: "Phantasmal Barrage",
			fr: "Offensive Spectrale",
			es: "Bombardeo Fantasmal",
			'es-mx': "Bombardeo Fantasmal",
			de: "Phantomfragmente",
			it: "Schegge Spettrali",
			pt: "Barricada Espectral"
		},

		effect: {
			en: "Discard all Energy from this Pokémon and place 12 damage counters on 1 of your opponent's Pokémon.",
			fr: "Défaussez toutes les Énergies de ce Pokémon. Placez 12 marqueurs de dégâts sur l'un des Pokémon de votre adversaire.",
			es: "Descarta todas las Energías de este Pokémon y pon 12 contadores de daño en uno de los Pokémon de tu rival.",
			'es-mx': "Descarta todas las Energías de este Pokémon y pon 12 contadores de daño en 1 de los Pokémon de tu rival.",
			de: "Lege alle Energien von diesem Pokémon auf deinen Ablagestapel und lege 12 Schadensmarken auf 1 Pokémon deines Gegners.",
			it: "Scarta tutte le Energie da questo Pokémon e metti 12 segnalini danno su uno dei Pokémon del tuo avversario.",
			pt: "Descarte todas as Energias deste Pokémon e coloque 12 contadores de dano em 1 dos Pokémon do seu oponente."
		}
	}],

	weaknesses: [
		{
			type: "Darkness",
			value: "×2",
		},
	],
	resistances: [
		{
			type: "Fighting",
			value: "-30",
		},
	],
	retreat: 1,
	regulationMark: "I",

	description: {
		en: "It probes its surroundings with all its senses save one—it doesn’t use its sense of sight. Spectrier’s kicks are said to separate soul from body.",
		fr: "Il se sert de tous ses sens pour se repérer, sauf celui de la vue. Un coup de ses sabots suffirait à séparer l'âme du corps de sa cible.",
		de: "Um sein Umfeld zu erkunden, nutzt es all seine Sinne – bis auf den Sehsinn. Wer von Phantoross getreten wird, verliert angeblich seine Seele."
	},

	variants: [
	{
		type: "holo",
		thirdParty: {
			cardmarket: 869709,
			tcgplayer: 675910,
			cardtrader: 370736
		}
	},
	{
		type: "reverse",
		foil: "duskball",
		thirdParty: {
			cardmarket: 870292,
			tcgplayer: 676930,
			cardtrader: 371021
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870291,
			tcgplayer: 677070,
			cardtrader: 371162
		}
	},
],
}

export default card
