export type SupportedLanguages =
// inter languages
	'en' | 'fr' | 'es' | 'es-mx' | 'it' | 'pt' | 'pt-br' | 'pt-pt' | 'de' | 'nl' | 'pl' | 'ru' |
	// Asian languages
	'ja' | 'ko' | 'zh-tw' | 'id' | 'th' | 'zh-cn'

export type Languages<T = string> = Partial<Record<SupportedLanguages, T>>

export interface Serie {
	id: string
	name: Languages

	/**
	 * Serie Energy cards
	 */
	energies?: Array<Types>
}

export type VariantType =  'normal' | 'holo' | 'reverse' | 'metal' | 'lenticular'
export type VariantStamps = '1st-edition' | 'w-promo' | 'pre-release' | 'pokemon-center' | 'set-logo' | 'staff' | 'pikachu-tail'
	| 'wotc' | 'd-edition-error' | '1st-edition-scratch-error' | "1st-edition-error" | '1st-movie' | '1st-movie-inverted'
	| 'pokemon-4-ever' | 'pokemon-center-ny'| '25th-celebration'
	| 'professor-program'
	| 'state-championships'
	| 'national-championships' | 'gym-challenge' | 'city-championships' | 'destiny-deoxys'
	| 'pokemon-day' | 'regional-championships' | 'international-championships' | 'stadium-challenge' | '10th-anniversary' | 'wizard-world-philadelphia'
	| 'wizard-world-chicago' | 'comic-con' | 'nintendo-world' | 'gen-con'
	| 'pokemon-rocks-america' | 'origins' | 'games-expo' | 'kraze-club'
	| 'countdown-calendar' | 'distributor-meeting'
	| 'origins-2008' | 'platinum'
	| 'player-rewards-program'
	| 'snowflake' | 'trick-or-trade' | 'horizons' | 'gamestop' | 'eb-games'
	| 'illustration-contest-2022' | 'illustration-contest-2024' | "poke-ball-league" | "great-ball-league" | "master-ball-league" | "ultra-ball-league" | "judge" | "asia-promo"
	| "international-championship-europe" | "international-championship-latin-america" | "international-championship-north-america" | 'ace-trainer' | 'game-on'
	| 'pikachu' | 'bulbasaur' | 'squirtle' | 'charmander' | 'pokeball' | '30th-pokeday' | 'mcdonalds' | 'pokemon-together' | 'rain-city' | 'tournament-collection' | 'fossil-museum'
	| 'asia-2023-24' | 'thank-you' | 'jr-stamp-rally' | 'grey-star' | 'pop-tournament' | 'chicago-2009' | 'scrye' | 'inquest-gamer'
	| 'poketour-99'  
	| '30th-anniversary' | 'toys-r-us' | 'build-a-bear'
	// placement cards
	| 'top-eight' | '4th-place' | '3rd-place' | '2nd-place' | '1st-place' | 'winner'
	// worlds-style placements
	| 'top-thirty-two'| 'top-sixteen' | 'quarter-finalist' | 'semi-finalist' | 'finalist' | 'champion'
	// '00s worlds
	| 'worlds-2004' | 'worlds-2005' | 'worlds-2006' | 'worlds-2007' | 'worlds-2008' | 'worlds-2009'
	// '10s worlds
	| 'worlds-2010' | 'worlds-2011' | 'worlds-2012' | 'worlds-2013' | 'worlds-2014' | 'worlds-2015' | 'worlds-2016' | 'worlds-2017'| 'worlds-2018' | 'worlds-2019' 
	// '20s worlds
	| 'worlds-2022' | 'worlds-2023' | 'worlds-2024' | 'worlds-2025' | 'worlds-2026'
	// worlds deck player signatures
	| 'chris-fulop' | 'kevin-nguyen' | 'reed-weichler' | 'tsuguyoshi-yamato' // 2004
	| 'curran-hill' | 'jeremy-maron' | 'michael-gonzalez' | 'takashi-yoneda' // 2005
	| 'hiroki-yano' | 'jason-klaczynski' | 'jimmy-ballard' | 'miska-saari' // 2006
	| 'akira-miyazaki' | 'jeremy-scharff-kim' | 'jun-hasebe' | 'tom-roos' // 2007
	| 'dylan-lefavour' | 'paul-atanassov' | 'tristan-robinson' // 2008 + jason-klaczynski
	| 'david-cohen' | 'jason-martinez' | 'stephen-silvestro' | 'tsubasa-nakamura' // 2009
	| 'michael-pramawat' | 'mychael-bryan' | 'yuka-furusawa' | 'yuta-komatsuda' // 2010
	| 'christopher-kan' | 'gustavo-wada' | 'ross-cawthon' // 2011 + david-cohen
	| 'chase-moloney' | 'igor-costa' | 'shuto-itagaki' | 'zachary-bokhari' // 2012
	| 'clement-lamberton' | 'yugo-sato' | 'ian-whiton' // 2013 + jason-klaczynski
	| 'andrew-estrada' | 'michikazu-tsuda' | 'trent-orndorff' | 'haruto-kobayashi' // 2014
	| 'patrick-martinez' | 'jacob-van-wagner' | 'rowan-stavenow' | 'alejandro-ng-guzman' // 2015
	| 'shunto-sadahiro' | 'jesper-eriksen' | 'cody-walinski' | 'shintaro-ito' // 2016
	| 'naoto-suzuki' | 'diego-cassiraga' | 'kabu-fukase' // 2017 + zachary-bokhari
	| 'pedro-eugenio-torres' | 'magnus-pedersen' | 'naohito-inoue' | 'robin-schulz' // 2018
	| 'henry-brand' | 'haruki-miyamoto' | 'kaya-lichtleitner' // 2019 + shintaro-ito
	| 'andre-chiasson' | 'ondrej-skubal' | 'sebastian-lashmet' | 'rikuto-ohashi' // 2022
	| 'gabriel-fernandez' | 'tord-reklev' | 'vance-kelley' | 'shao-tong-yen' // 2023
	| 'jesse-parker' | 'sakuya-ota' | 'fernando-cifuentes' | 'evan-pavelski' // 2024
	| 'jose-cruz-galindo-resendiz' | 'liao-fu-guan' | 'riley-mckay' | 'yuya-okita' // 2025

export interface variant_detailed {
	/**
	 * define the variant type
	 * - normal: no holographic elements
	 * - holo: the illustration has a foil
	 * - reverse: everything but the illustration is foiled
	 */
	type: VariantType

	/**
	 * Some older sets had specific subtypes for the cards
	 * i.e Base Set had shadowless with and without a 1st-edition stamp.
	 * and the Unlimited version of the set had no shadow.
	 */
	subtype?: 'shadowless' | 'unlimited' | '1999-2000-copyright' | 'missing-expansion-symbol' | 'gold-border'
		| 'missing-hp' | 'aoki-error' | '1999-copyright' | 'evolution-box-error' | 'no-holo-error' | 'd-ink-dot-error'
		| 'energy-symbol-error' | 'text-error' | 'shifted-energy-cost' | 'japanese-back' | 'no-e-reader' | 'rarity-error'
		| 'cosmos' | 'blue-border' | 'glossy' | 'shadowless-red-cheek' | '2019-copyright' | '2020-copyright' | 'nintedo-error'
		| '1995-1998-copyright' | 'no-rarity' | 'missing-retreat-cost' | 'phanphy-error' | 'peelable-ditto'

	/**
	 * define the size of the card
	 * - standard: the classic size of a card
	 * - jumbo: also said oversized, big card.
	 */
	size?: 'standard' | 'jumbo'

	// TODO: rename to 'stamps' on v3
	/**
	 * indicate that this variant has a stamp
	 * a card may have multiple stamps, example "Ethan's Typhlosion pre-release staff"
	 * this was a pre-release card only given to staff and has both the set-logo and the staff stamp.
	 * - 1st-edition: a 1st-edition card (mostly for the first series of the game)
	 * - w-promo:
	 * - pre-release:
	 * - pokemon-center: a card that is stamped with the Pokémon Center logo
	 * - set-promo: a card that is stamped with the set logo
	 * - staff: a card that is stamped with the staff text
	 * - gamestop: a card that is stamped with the GameStop logo
	 * - eb-games: a card that is stamped with the EB Games logo
	 * - snowflake: a card that is stamped with a snowflake, available in the yearly advent calendar
	 * - trick-or-trade: a card that is stamped with a pikachu-pumpkin, available in the yearly halloween/trick-or-trade boosters
	 * - ace-trainer: a card that is stamped with a golden ACE TRAINER, won by getting 200 championship points in the season since 2025 season.
	 * - game-on: a card that is stamped with "Pokémon Game On!", a regional exclusive promotional distribution in Southeast Asia.
	 * - player-rewards-program: a card that is stamped with the player reward logo, available in the yearly player rewards program (play! pokemon prize pack)
	 */
	stamp?: Array<VariantStamps>

	/**
	 * for the holo & reverse, **optional** indicate which foil is used on the card
	 */
	foil?: 'pokeball' | 'greatball' | 'ultraball' | 'masterball' | 'gold' | 'cosmos' | 'galaxy' | 'starlight' | 'energy' | 'cracked-ice'
	| 'mirror' | 'league' | 'player-reward' | 'professor-program' | 'tinsel' | 'loveball' | 'friendball' | 'quickball' | 'team-rocket' | 'duskball' | 'rainbow' | 'glitter' | 'crosshatch' | 'firework'


	/**
	 * list of languages for which this variant is available
	 * if not set, the variant is available in all languages
	 */
	languages?: SupportedLanguages[]

	thirdParty?: {
		tcgplayer?: number
		cardmarket?: number
		cardtrader?: number
	}
}

interface variants {
	/**
	 * Card base version
	 */
	normal?: boolean
	/**
	 * Holo Reverse
	 * (colored Background holographic)
	 */
	reverse?: boolean
	/**
	 * Holo Card
	 * (illustration holographic)
	 */
	holo?: boolean

	/**
	 * can have a first Edition stamp
	 */
	firstEdition?: boolean

	/**
	 * Can be found in Jumob Format
	 */
	jumbo?: boolean

	/**
	 * Card has a pre-release stamp
	 */
	preRelease?: boolean

	/**
	 * Card has a W stamp
	 */
	wPromo?: true
}

export type Types = 'Colorless' | 'Darkness' | 'Dragon' |
	'Fairy' | 'Fighting' | 'Fire' |
	'Grass' | 'Lightning' | 'Metal' |
	'Psychic' | 'Water'

type ISODate = `${number}-${number}-${number}`

export interface Set {
	id: string
	name: Languages
	/**
	 * Partial list of abbreviations, this is currently a Work in Progress feature
	 */
	abbreviations?: Partial<Omit<Languages, 'en'> & { official?: string }>
	serie: Serie
	tcgOnline?: string

	cardCount: {
		official: number
	}

	boosters?: Record<string, {
		name: Languages<string>
	}>

	releaseDate: ISODate | Languages<ISODate>

	thirdParty?: {
		cardmarket?: number
		tcgplayer?: number
		cardtrader?: number
	}
}

export interface Card {
	/**
	 * Card Name (Including the suffix if next to card name)
	 */
	name: Languages

	/**
	 * Card illustrator
	 */
	illustrator?: string

	/**
	 * indicate in which boosters the card is available
	 */
	boosters?: Array<string>

	/**
	 * Card Rarity
	 *
	 * notes:
	 *
	 * - Currently in the work to be coherent with the official card lists
	 * - the rarities Shiny rare V and Shiny rare VMAX are one rarity in the official but separated in the API
	 *
	 * Examples (link should be up to date):
	 * - ACE SPEC Rare: https://www.tcgdex.net/database/Scarlet-&-Violet/Temporal-Forces/141-pokemon
	 * - Amazing Rare: https://www.tcgdex.net/database/Sword-&-Shield/Shining-Fates/17-Reshiram
	 * - Classic Collection: https://www.tcgdex.net/database/Sword-&-Shield/Celebrations/2A-Blastoise
	 * - Common: https://www.tcgdex.net/database/xy/xy9/1
	 * - Double rare: https://www.tcgdex.net/database/Scarlet-&-Violet/151/003-Venusaur-ex
	 * - Full Art Trainer: https://www.tcgdex.net/database/Sword-&-Shield/Silver-Tempest/TG01-Braixen
	 * - Holo Rare: https://www.tcgdex.net/database/Sword-&-Shield/Astral-Radiance/014-Shaymin
	 * - Holo Rare V: https://www.tcgdex.net/database/Sword-&-Shield/Darkness-Ablaze/1-Butterfree-V
	 * - Holo Rare VMAX: https://www.tcgdex.net/database/Sword-&-Shield/Darkness-Ablaze/2-Butterfree-VMAX
	 * - Holo Rare VSTAR: https://www.tcgdex.net/database/Sword-&-Shield/Astral-Radiance/018-Hisuian-Lilligant-VSTAR
	 * - Hyper rare: https://www.tcgdex.net/database/Scarlet-&-Violet/151/205-Mew-ex
	 * - Illustration rare: https://www.tcgdex.net/database/Scarlet-&-Violet/151/166-Bulbasaur
	 * - LEGEND: https://www.tcgdex.net/database/HeartGold-&-SoulSilver/HeartGold-SoulSilver/111-HoOh-LEGEND
	 * - None: https://www.tcgdex.net/database/sm/smp/SM01
	 * - Radiant Rare: https://www.tcgdex.net/database/Sword-&-Shield/Silver-Tempest/016-Radiant-Tsareena
	 * - Rare: https://www.tcgdex.net/database/xy/xy9/3
	 * - Rare Holo: https://www.tcgdex.net/database/Platinum/Platinum/1-Ampharos
	 * - Rare Holo LV.X: https://www.tcgdex.net/database/Platinum/Platinum/122-Dialga-G
	 * - Rare PRIME: https://www.tcgdex.net/database/HeartGold-&-SoulSilver/HeartGold-SoulSilver/105-Ampharos
	 * - Rare Shining: https://www.tcgdex.net/database/Sun-&-Moon/Shining-Legends/9-Shining-Genesect
	 * - Secret Rare: https://www.tcgdex.net/database/Sword-&-Shield/Shining-Fates/73-Alcremie-VMAX
	 * - Shiny rare: https://www.tcgdex.net/database/Sword-&-Shield/Shining-Fates/SV001-Rowlet
	 * - Shiny Ultra Rare: https://www.tcgdex.net/database/Scarlet-&-Violet/Paldean-Fates/213-Toedscruel-ex
	 * - Shiny rare V: https://www.tcgdex.net/database/Sword-&-Shield/Shining-Fates/SV105-Rillaboom-V
	 * - Shiny rare VMAX: https://www.tcgdex.net/database/Sword-&-Shield/Shining-Fates/SV106-Rillaboom-VMAX
	 * - Special illustration rare: https://www.tcgdex.net/database/Scarlet-&-Violet/151/198-Venusaur-ex
	 * - Ultra Rare: https://www.tcgdex.net/database/Sword-&-Shield/Shining-Fates/18-Cinderace-V
	 * - Uncommon: https://www.tcgdex.net/database/Sword-&-Shield/Darkness-Ablaze/136-Furret
	 */
	rarity: 'ACE SPEC Rare' | 'Amazing Rare' | 'Classic Collection' | 'Common' |
			'Double rare' | 'Full Art Trainer' | 'Holo Rare' | 'Holo Rare V' |
			'Holo Rare VMAX' | 'Holo Rare VSTAR' | 'Hyper rare' | 'Illustration rare' |
			'LEGEND' | 'None' | 'Radiant Rare' | 'Rare' | 'Rare Holo' | 'Rare Holo LV.X' |
			'Rare PRIME' | 'Rare Shining' | 'Secret Rare' | 'Shiny Ultra Rare' | 'Shiny rare' | 'Shiny rare V' |
			'Shiny rare VMAX' | 'Special illustration rare' | 'Ultra Rare' | 'Uncommon'
			// Black White rare
			| 'Black White Rare'
			| 'Mega Hyper Rare'
			| 'Mega Attack Rare'
			| 'Triple Rare'
			// Japanese Character Rares (since SM11b Dream League)
			| 'Character Rare' | 'Character Super Rare'
			// Futuristic Rare (30th Celebration)
			| 'Futuristic Rare'
			// Pokémon TCG Pocket Rarities
			| 'One Diamond' | 'Two Diamond' | 'Three Diamond' | 'Four Diamond' | 'One Star' | 'Two Star' | 'Three Star' | 'Crown' | 'One Shiny' | 'Two Shiny'
			| 'Promo' | 'Prism Star'
			| 'Pikachu Rare'
			// the red/green/blue Mew prints of 30th Celebration
			| 'RGB Rare'

	/**
	 * Card Category
	 *
	 * - Pokemon
	 * - Trainer
	 * - Energy
	 */
	category: 'Pokemon' | 'Trainer' | 'Energy'

	/**
	 * Card Variants (Override Set Variants)
	 */
	variants?: variants | Array<variant_detailed>

	/**
	 * Card Set
	 */
	set: Set

	/**
	 * Card regulation Mark
	 *
	 * note: added from Sword & Shield
	 */
	regulationMark?: string

	/**
	 * Pokemon only elements
	 */

	/**
	 * Pokemon Pokedex ID
	 */
	dexId?: Array<number>

	/**
	 * Additional Pokedex IDs for Pokemon that appear in the artwork but are not the card's main Pokemon.
	 */
	cameoDexIds?: Array<number>

	/**
	 * Pokemon HP
	 */
	hp?: number

	/**
	 * Pokemon Types
	 */
	types?: Array<Types> // ex for multiple https://www.tcgdex.net/database/ex/ex13/17

	/**
	 * Pokemon Sub Evolution
	 */
	evolveFrom?: Languages

	/**
	 * Pokemon Weight
	 */
	weight?: string

	/**
	 * Pokemon Description
	 */
	description?: Languages

	/**
	 * Level of the Pokemon
	 *
	 * NOTE: can be equal to 'X' when the pokemon is a LEVEL-UP one
	 */
	level?: number | string

	/**
	 * Pokemon Stage
	 *
	 * - Basic https://www.tcgdex.net/database/xy/xy9/1
	 * - BREAK https://www.tcgdex.net/database/xy/xy9/18
	 * - LEVEL-UP https://www.tcgdex.net/database/dp/dp1/121
	 * - MEGA https://www.tcgdex.net/database/xy/xy1/2
	 * - RESTORED https://www.tcgdex.net/database/bw/bw5/53
	 * - Stage1 https://www.tcgdex.net/database/xy/xy9/2
	 * - Stage2 https://www.tcgdex.net/database/xy/xy9/3
	 * - VMAX https://www.tcgdex.net/database/swsh/swsh1/50
	 * - Baby https://www.tcgdex.net/database/swsh/cel25/20A
	 * - VSTAR https://www.tcgdex.net/database/swsh/swsh9/14
	 */
	stage?: 'Basic' | 'BREAK' | 'LEVEL-UP' | 'MEGA' | 'RESTORED' | 'Stage1' | 'Stage2' | 'VMAX' | 'V-UNION' | 'Baby' | 'VSTAR'

	/**
	 * Card Suffix
	 *
	 * - EX https://www.tcgdex.net/database/bw/bw4/54
	 * - GX https://www.tcgdex.net/database/sm/sm12/4
	 * - V https://www.tcgdex.net/database/swsh/swsh1/1
	 * - Legend https://www.tcgdex.net/database/hgss/hgss1/114
	 * - Prime https://www.tcgdex.net/database/hgss/hgss2/85
	 * - SP https://www.tcgdex.net/database/pl/pl1/7
	 * - TAG TEAM-GX https://www.tcgdex.net/database/sm/sm12/226
	 * - ex https://www.tcgdex.net/database/ex/ex2/94
	 * ex is the gen 3 and 9 mechanic while EX is the gen 5 and 6 mechanic.
	 * Despite the name similarity the 2 mechanics are not the same,
	 * evolved pokemon are handled differently between them,
	 * and pokemon EX are not considered pokemon ex and vice versa.
	 * The ruling on the matter: https://compendium.pokegym.net/ruling/1828/
	 */
	suffix?: 'EX' | 'GX' | 'V' | 'Legend' | 'Prime' | 'SP' | 'TAG TEAM-GX' | 'ex'

	/**
	 * Pokemon Held Item
	 *
	 * ex https://www.tcgdex.net/database/dp/dp2/75
	 */
	item?: {
		name: Languages
		effect: Languages
	}

	/**
	 * Pokemon Abilities
	 *
	 * multi abilities ex https://www.tcgdex.net/database/ex/ex15/10
	 */
	abilities?: Array<{
		type: 'Pokemon Power' | 'Poke-BODY' | 'Poke-POWER' | 'Ability' | 'Ancient Trait'
		name: Languages
		effect: Languages
	}>

	/**
	 * Pokemon Attacks
	 */
	attacks?: Array<{
		cost?: Array<Types>
		name: Languages
		effect?: Languages
		damage?: string | number
	}>

	/**
	 * Pokemon Weaknesses
	 */
	weaknesses?: Array<{
		type: Types
		value?: string
	}>

	resistances?: Array<{
		type: Types
		value?: string
	}>

	retreat?: number

	//Trainer/Energy
	effect?: Languages

	// Trainer Only
	trainerType?: 'Supporter' | // https://www.tcgdex.net/database/ex/ex7/83
		'Item' | // https://www.tcgdex.net/database/ex/ex7/89
		'Stadium' | // https://www.tcgdex.net/database/ex/ex7/87
		'Tool' | // https://www.tcgdex.net/database/neo/neo1/93
		'Ace Spec' | // https://www.tcgdex.net/database/bw/bw7/139
		'Technical Machine' | // https://www.tcgdex.net/database/ecard/ecard1/144
		'Goldenrod Game Corner' | // https://www.tcgdex.net/database/neo/neo1/83
		'Rocket\'s Secret Machine' // https://www.tcgdex.net/database/ex/ex7/84

	// Energy Only
	energyType?: 'Normal' | // https://www.tcgdex.net/database/ecard/ecard1/160
		'Special' // https://www.tcgdex.net/database/ecard/ecard1/158

	thirdParty?: {
		tcgplayer?: number
		cardmarket?: number
		cardtrader?: number
	}
}

/**
 * Filter for cards legality
 */
export interface Filter {
	includes: {
		/**
		 * series to be included
		 */
		series: Array<string>
		/**
		 * Set to be included in the filter
		 * ex: swsh1
		 */
		sets: Array<string>
		/**
		 * Filter by regulation Marks on the cards
		 * ex: 'D'
		 */
		regulationMark: Array<string>
	}
	excludes: {
		/**
		 * sets to be excluded
		 */
		sets: Array<string>
		/**
		 * Global Ids of banned cards
		 * ex: swsh1-1
		 */
		cards: Array<string>
	}
}

export interface Deck {
	id: `td.${string}.${string}`
	set: Set
	name: Languages
	typesFocus: Array<Types>
	cards: Array<{
		/**
		 * Card Global ID
		 */
		id: string
		/**
		 * Card quantity in the deck
		 */
		quantity?: number
		/**
		 * Card variant
		 */
		variant?: keyof Omit<variants, 'normal' | 'firstEdition'>
	} | string>
}
