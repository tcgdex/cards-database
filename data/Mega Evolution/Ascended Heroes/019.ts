import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Team Rocket's Spidops",
		fr: "Filentrappe de la Team Rocket",
		es: "Spidops del Team Rocket",
		'es-mx': "Spidops del Equipo Rocket",
		de: "Team Rockets Spinsidias",
		it: "Spidops del Team Rocket",
		pt: "Spidops da Equipe Rocket"
	},

	evolveFrom: {
		en: "Team Rocket's Tarountula",
		fr: "Tissenboule de la Team Rocket",
		es: "Tarountula del Team Rocket",
		'es-mx': "Tarountula del Equipo Rocket",
		de: "Team Rockets Tarundel",
		it: "Tarountula del Team Rocket",
		pt: "Tarountula da Equipe Rocket",
	},

	illustrator: "Taiga Kasai",
	rarity: "Rare",
	category: "Pokemon",
	dexId: [918],
	hp: 130,
	types: ["Grass"],
	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			en: "Charging Up",
			fr: "Recharge",
			es: "Cargando",
			'es-mx': "Cargando",
			de: "Aufladen",
			it: "Caricamento",
			pt: "Carregando"
		},

		effect: {
			en: "Once during your turn, you may attach a Basic Energy card from your discard pile to this Pokémon.",
			fr: "Une fois pendant votre tour, vous pouvez attacher une carte Énergie de base de votre pile de défausse à ce Pokémon.",
			es: "Una vez durante tu turno, puedes unir 1 carta de Energía Básica de tu pila de descartes a este Pokémon.",
			'es-mx': "Una vez durante tu turno, puedes unir 1 carta de Energía Básica de tu pila de descartes a este Pokémon.",
			de: "Einmal während deines Zuges kannst du 1 Basis-Energiekarte aus deinem Ablagestapel an dieses Pokémon anlegen.",
			it: "Una sola volta durante il tuo turno, puoi assegnare a questo Pokémon una carta Energia base dalla tua pila degli scarti.",
			pt: "Uma vez durante o seu turno, você poderá ligar uma carta de Energia Básica da sua pilha de descarte a este Pokémon."
		}
	}],

	attacks: [{
		cost: ["Grass", "Colorless"],

		name: {
			en: "Rocket Rush",
			fr: "Ruée Rocket",
			es: "Embestida Rocket",
			'es-mx': "Asalto Rocket",
			de: "Rocket-Ansturm",
			it: "Raffica Rocket",
			pt: "Raiva Rocket"
		},

		effect: {
			en: "This attack does 30 damage for each of your Team Rocket's Pokémon in play.",
			fr: "Cette attaque inflige 30 dégâts pour chacun de vos Pokémon de la Team Rocket en jeu.",
			es: "Este ataque hace 30 puntos de daño por cada uno de tus Pokémon del Team Rocket en juego.",
			'es-mx': "Este ataque hace 30 puntos de daño por cada uno de tus Pokémon del Equipo Rocket en juego.",
			de: "Diese Attacke fügt für jedes deiner Team Rockets Pokémon im Spiel 30 Schadenspunkte zu.",
			it: "Questo attacco infligge 30 danni per ogni tuo Pokémon del Team Rocket in gioco.",
			pt: "Este ataque causa 30 pontos de dano para cada um dos seus Pokémon da Equipe Rocket em jogo."
		},

		damage: "30×"
	}],

	weaknesses: [
		{
			type: "Fire",
			value: "×2",
		},
	],
	retreat: 2,
	regulationMark: "I",

	description: {
		en: "It clings to branches and ceilings using its threads and moves without a sound. It takes out its prey before the prey even notices it.",
		fr: "Ce Pokémon s'accroche aux branches ou aux plafonds grâce à son fil et se déplace en silence. Il élimine ses proies sans qu'elles le remarquent.",
		de: "Spinsidias hängt sich mit seinem Faden an Äste oder Decken und bewegt sich lautlos. Es erlegt seine Beute, bevor diese es bemerken kann."
	},

	variants: [
	{
		type: "holo",
		thirdParty: {
			cardmarket: 869630,
			tcgplayer: 675831,
			cardtrader: 370658
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870167,
			tcgplayer: 677008,
			cardtrader: 371099
		}
	},
	{
		type: "reverse",
		foil: "team-rocket",
		thirdParty: {
			cardmarket: 870168,
			tcgplayer: 676868,
			cardtrader: 370958
		}
	},
],
}

export default card
