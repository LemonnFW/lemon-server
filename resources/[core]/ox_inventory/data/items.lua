return {
	['testburger'] = {
		label = 'Test Burger',
		weight = 220,
		degrade = 60,
		client = {
			image = 'burger_chicken.png',
			status = { hunger = 200000 },
			anim = 'eating',
			prop = 'burger',
			usetime = 2500,
			export = 'ox_inventory_examples.testburger'
		},
		server = {
			export = 'ox_inventory_examples.testburger',
			test = 'what an amazingly delicious burger, amirite?'
		},
		buttons = {
			{
				label = 'Lick it',
				action = function(slot)
					print('You licked the burger')
				end
			},
			{
				label = 'Squeeze it',
				action = function(slot)
					print('You squeezed the burger :(')
				end
			},
			{
				label = 'What do you call a vegan burger?',
				group = 'Hamburger Puns',
				action = function(slot)
					print('A misteak.')
				end
			},
			{
				label = 'What do frogs like to eat with their hamburgers?',
				group = 'Hamburger Puns',
				action = function(slot)
					print('French flies.')
				end
			},
			{
				label = 'Why were the burger and fries running?',
				group = 'Hamburger Puns',
				action = function(slot)
					print('Because they\'re fast food.')
				end
			}
		},
		consume = 0.3
	},

	['bandage'] = {
		label = 'Bandage',
		weight = 115,
		client = {
			anim = { dict = 'missheistdockssetup1clipboard@idle_a', clip = 'idle_a', flag = 49 },
			prop = { model = `prop_rolled_sock_02`, pos = vec3(-0.14, -0.14, -0.08), rot = vec3(-50.0, -50.0, 0.0) },
			disable = { move = true, car = true, combat = true },
			usetime = 2500,
		}
	},

	-- [LEMON PATCH] lemon_crime: dirty money. Count = dollars. Banks, ATMs and tills refuse it; launder it.
	['black_money'] = {
		label = 'Marked bills',
		weight = 0.1,
		description = 'Rolled cash with a story you would rather not tell. No bank will take it.',
		client = { image = 'black_money.svg' },
	},

	['safe_stack'] = {
		label = 'Banded cash',
		weight = 500,
		stack = false,
		description = 'A banded stack from a store safe. Break the band to count it.',
		client = { image = 'safe_stack.svg', export = 'lemon_robbery.openStack' },
	},

	['heist_folder'] = {
		label = 'Manila folder',
		weight = 200,
		stack = false,
		description = 'Floor plans, a branch name and a lot of numbers in neat handwriting.',
		client = { image = 'heist_folder.svg', export = 'lemon_heist.useFolder' },
	},

	['fleeca_keycard'] = {
		label = 'Fleeca keycard',
		weight = 10,
		stack = false,
		description = 'A branch manager\'s card. It opens the vault time lock.',
		client = { image = 'fleeca_keycard.svg' },
	},

	['heist_drill'] = {
		label = 'Heavy drill',
		weight = 6000,
		stack = false,
		description = 'A thermal-lance drill rig with a diamond bit. The bit leaves its own pattern.',
		client = { image = 'heist_drill.svg' },
	},

	['bank_bundle'] = {
		label = 'Bank bundle',
		weight = 400,
		stack = false,
		description = 'A strapped bundle from a bank vault. Break the band to count it.',
		client = { image = 'bank_bundle.svg', export = 'lemon_heist.openBundle' },
	},

	['gold_bar'] = { label = 'Gold bar', weight = 1000, stack = true, description = 'Stamped, numbered and very heavy for its size.', client = { image = 'gold_bar.svg' } },
	['bearer_bond'] = { label = 'Bearer bond', weight = 20, stack = true, description = 'Pays whoever holds it. Banks keep the numbers.', client = { image = 'bearer_bond.svg' } },

	['bolt_cutters'] = {
		label = 'Bolt cutters',
		weight = 2500,
		description = 'Long handles, short temper. Padlocks hate them.',
		client = { image = 'bolt_cutters.svg' },
	},

	['dyed_bills'] = {
		label = 'Dyed bills',
		weight = 0.1,
		description = 'Cash stained red by a dye pack. Hard to spend, harder to explain.',
		client = { image = 'dyed_bills.svg' },
	},

	-- [LEMON PATCH] lemon_crime: loot only a fence buys (crime.fence.<item> on the Economy Desk)
	['jewellery'] = { label = 'Jewellery', weight = 100, stack = true, description = 'Rings and chains in a velvet pouch. Not yours.', client = { image = 'jewellery.svg' } },
	['gold_watch'] = { label = 'Gold watch', weight = 150, stack = true, description = 'Heavy, engraved, and somebody misses it.', client = { image = 'gold_watch.svg' } },
	['laptop'] = { label = 'Laptop', weight = 2500, stack = false, description = 'Locked, but the fence knows someone.', client = { image = 'laptop.svg' } },
	['phone_stolen'] = { label = 'Locked phone', weight = 200, stack = true, description = "Someone else's phone. It keeps buzzing.", client = { image = 'phone_stolen.svg' } },
	['painting'] = { label = 'Painting', weight = 4000, stack = false, description = 'Oil on canvas, in a frame worth more than your car.', client = { image = 'painting.svg' } },
	['tv'] = { label = 'Flat-screen TV', weight = 12000, stack = false, description = 'Big, awkward, and very obviously not yours.', client = { image = 'tv.svg' } },

	['burger'] = {
		label = 'Burger',
		weight = 220,
		client = {
			status = { hunger = 200000 },
			anim = 'eating',
			prop = 'burger',
			usetime = 2500,
			notification = 'You ate a delicious burger'
		},
	},

	['sprunk'] = {
		label = 'Sprunk',
		weight = 350,
		client = {
			status = { thirst = 200000 },
			anim = { dict = 'mp_player_intdrink', clip = 'loop_bottle' },
			prop = { model = `prop_ld_can_01`, pos = vec3(0.01, 0.01, 0.06), rot = vec3(5.0, 5.0, -180.5) },
			usetime = 2500,
			notification = 'You quenched your thirst with a sprunk'
		}
	},

	-- [LEMON PATCH] lemon_shops consumables
	['sandwich'] = {
		label = 'Sandwich',
		weight = 180,
		description = 'Ham and cheese, slightly squashed.',
		client = {
			image = 'sandwich.svg',
			status = { hunger = 150000 },
			anim = 'eating',
			prop = { model = `prop_sandwich_01`, pos = vec3(0.05, -0.02, -0.03), rot = vec3(150.0, 340.0, 170.0) },
			usetime = 3000,
		},
	},

	['chips'] = {
		label = 'Chips',
		weight = 90,
		description = 'A bag of Big Cheese chips.',
		client = {
			image = 'chips.svg',
			status = { hunger = 60000, thirst = -20000 },
			anim = 'eating',
			prop = { model = `v_ret_ml_chips2`, pos = vec3(0.01, -0.05, -0.1), rot = vec3(0.0, 0.0, 90.0) },
			usetime = 2500,
		},
	},

	['coffee'] = {
		label = 'Coffee',
		weight = 250,
		description = 'Hot, black, and the only thing keeping you awake.',
		client = {
			image = 'coffee.svg',
			status = { thirst = 100000, stress = -15000 },
			anim = { dict = 'amb@world_human_drinking@coffee@male@idle_a', clip = 'idle_c' },
			prop = { model = `p_amb_coffeecup_01`, pos = vec3(0.0, 0.0, 0.0), rot = vec3(0.0, 0.0, 0.0) },
			usetime = 3000,
		},
	},

	-- [LEMON PATCH] lemon_blueprints: notes on how a crime is done. metadata { bp, piece } (piece sheets), { bp } (full)
	['bp_piece'] = {
		label = 'Blueprint sheet', weight = 10, stack = true,
		description = 'One sheet of blue paper, covered in notes.',
		client = { image = 'bp_piece.svg', export = 'lemon_blueprints.read' },
	},
	['bp_full'] = {
		label = 'Blueprint', weight = 40, stack = true,
		description = 'Four sheets taped together: every step, start to finish.',
		client = { image = 'bp_full.svg', export = 'lemon_blueprints.read' },
	},

	-- [LEMON PATCH] lemon_venues menu: made at a bar, carries its quality and venue in metadata
	['vn_burger'] = {
		label = 'Smash burger', weight = 300, stack = true,
		description = 'Two patties, cheese, the works. From the grill at a bar.',
		client = { image = 'vn_burger.svg', status = { hunger = 260000 }, anim = 'eating',
			prop = { model = `prop_cs_burger_01`, pos = vec3(0.02, 0.02, -0.02), rot = vec3(0.0, 0.0, 0.0) }, usetime = 4000 },
	},
	['vn_fries'] = {
		label = 'Fries', weight = 150, stack = true,
		description = 'Hot, salty, gone in a minute.',
		client = { image = 'vn_fries.svg', status = { hunger = 110000, thirst = -15000 }, anim = 'eating',
			prop = { model = `prop_food_bs_chips`, pos = vec3(0.02, 0.0, -0.05), rot = vec3(0.0, 0.0, 0.0) }, usetime = 3000 },
	},
	['vn_wings'] = {
		label = 'Hot wings', weight = 250, stack = true,
		description = 'Sticky, spicy, needs a napkin.',
		client = { image = 'vn_wings.svg', status = { hunger = 190000, thirst = -20000 }, anim = 'eating',
			prop = { model = `prop_cs_steak`, pos = vec3(0.02, 0.02, -0.02), rot = vec3(0.0, 0.0, 0.0) }, usetime = 3500 },
	},
	['vn_beer'] = {
		label = 'Draught beer', weight = 500, stack = true,
		description = 'A cold pint, poured at the bar.',
		client = { image = 'vn_beer.svg', status = { thirst = 150000, stress = -45000 },
			anim = { dict = 'mp_player_intdrink', clip = 'loop_bottle' },
			prop = { model = `prop_pint_glass_01`, pos = vec3(0.0, 0.0, 0.05), rot = vec3(0.0, 0.0, 0.0) }, usetime = 4000 },
	},
	['vn_whiskey'] = {
		label = 'Whiskey', weight = 200, stack = true,
		description = 'A measure over ice.',
		client = { image = 'vn_whiskey.svg', status = { thirst = 40000, stress = -70000 },
			anim = { dict = 'mp_player_intdrink', clip = 'loop_bottle' },
			prop = { model = `prop_drink_whisky`, pos = vec3(0.0, 0.0, 0.05), rot = vec3(0.0, 0.0, 0.0) }, usetime = 3000 },
	},
	['vn_margarita'] = {
		label = 'Margarita', weight = 300, stack = true,
		description = 'Salt on the rim, lime on the side.',
		client = { image = 'vn_margarita.svg', status = { thirst = 110000, stress = -55000 },
			anim = { dict = 'mp_player_intdrink', clip = 'loop_bottle' },
			prop = { model = `prop_cocktail`, pos = vec3(0.0, 0.0, 0.05), rot = vec3(0.0, 0.0, 0.0) }, usetime = 3500 },
	},
	['vn_soda'] = {
		label = 'Fountain soda', weight = 400, stack = true,
		description = 'A big cup of fizz from the fountain, lots of ice.',
		client = { image = 'vn_soda.svg', status = { thirst = 160000 },
			anim = { dict = 'mp_player_intdrink', clip = 'loop_bottle' },
			prop = { model = `prop_food_bs_juice01`, pos = vec3(0.0, 0.0, 0.05), rot = vec3(0.0, 0.0, 0.0) }, usetime = 3000 },
	},
	['vn_shake'] = {
		label = 'Milkshake', weight = 450, stack = true,
		description = 'Thick enough to stand the straw up in.',
		client = { image = 'vn_shake.svg', status = { hunger = 60000, thirst = 90000, stress = -25000 },
			anim = { dict = 'mp_player_intdrink', clip = 'loop_bottle' },
			prop = { model = `prop_food_bs_juice01`, pos = vec3(0.0, 0.0, 0.05), rot = vec3(0.0, 0.0, 0.0) }, usetime = 3500 },
	},

	['beer'] = {
		label = 'Pißwasser',
		weight = 400,
		description = 'Liberty City\'s finest. Takes the edge off.',
		client = {
			image = 'beer.svg',
			status = { thirst = 120000, stress = -40000 },
			anim = { dict = 'mp_player_intdrink', clip = 'loop_bottle' },
			prop = { model = `prop_amb_beer_bottle`, pos = vec3(0.0, 0.0, 0.05), rot = vec3(0.0, 0.0, 0.0) },
			usetime = 3500,
		},
	},

	['parachute'] = {
		label = 'Parachute',
		weight = 8000,
		stack = false,
		client = {
			anim = { dict = 'clothingshirt', clip = 'try_shirt_positive_d' },
			usetime = 1500
		}
	},

	['garbage'] = {
		label = 'Garbage',
	},

	['paperbag'] = {
		label = 'Paper Bag',
		weight = 1,
		stack = false,
		close = false,
		consume = 0
	},

	['identification'] = {
		label = 'Identification',
		client = {
			image = 'card_id.png'
		}
	},

	['panties'] = {
		label = 'Knickers',
		weight = 10,
		consume = 0,
		client = {
			status = { thirst = -100000, stress = -25000 },
			anim = { dict = 'mp_player_intdrink', clip = 'loop_bottle' },
			prop = { model = `prop_cs_panties_02`, pos = vec3(0.03, 0.0, 0.02), rot = vec3(0.0, -13.5, -1.5) },
			usetime = 2500,
		}
	},

	['lockpick'] = {
		label = 'Lockpick',
		weight = 160,
	},

	-- [LEMON PATCH] physical vehicle keys (lemon_vehicles). Metadata: plate, cut, temp?
	['vehicle_key'] = {
		label = 'Vehicle key',
		weight = 20,
		stack = false,
		close = true,
		description = 'A key with a plate number on the tag.',
		client = { image = 'vehicle_key.svg' },
	},

	-- [LEMON PATCH] lemon_housing: apartment keys (metadata unit, v = lock version, label)
	['house_key'] = {
		label = 'House key',
		weight = 15,
		stack = false,
		close = true,
		description = 'A front-door key on a numbered tag.',
		client = { image = 'house_key.svg' },
	},

	-- [LEMON PATCH] lemon_banking: debit cards (metadata cardId, last4, holder; cloned = true for skimmed copies)
	['bank_card'] = {
		label = 'Debit card',
		weight = 5,
		stack = false,
		close = true,
		description = 'A Fleeca debit card.',
		client = { image = 'bank_card.svg' },
	},

	-- [LEMON PATCH] lemon_banking: fits over an ATM card slot and records cards and PINs
	['atm_skimmer'] = {
		label = 'ATM skimmer',
		weight = 250,
		description = 'A plastic sleeve with a hidden reader. Fits over an ATM card slot.',
		client = { image = 'atm_skimmer.svg' },
	},

	-- [LEMON PATCH] lemon_fuel: siphon fuel out of a vehicle into a jerry can
	['siphon_hose'] = {
		label = 'Siphon hose',
		weight = 300,
		description = 'A length of clear tubing. Hold a jerry can and look at a car.',
		client = { image = 'siphon_hose.svg' },
	},

	-- [LEMON PATCH] lemon_phone: carry it to reach Shadow (the dark web) on your phone
	['id_card'] = {
		label = 'State ID',
		weight = 5,
		stack = false,
		close = true,
		consume = 0,
		description = 'San Andreas state identification card.',
		client = { image = 'id_card.svg', export = 'lemon_licenses.showCard' },
	},

	['driver_license'] = {
		label = 'Driver licence',
		weight = 5,
		stack = false,
		close = true,
		consume = 0,
		description = 'San Andreas driver licence. The classes are printed on the back.',
		client = { image = 'driver_license.svg', export = 'lemon_licenses.showCard' },
	},

	['weapon_license'] = {
		label = 'Firearms permit',
		weight = 5,
		stack = false,
		close = true,
		consume = 0,
		description = 'Permit to buy and carry firearms.',
		client = { image = 'weapon_license.svg', export = 'lemon_licenses.showCard' },
	},

	['pilot_license'] = {
		label = 'Pilot licence',
		weight = 5,
		stack = false,
		close = true,
		consume = 0,
		description = 'Private pilot licence.',
		client = { image = 'pilot_license.svg', export = 'lemon_licenses.showCard' },
	},

	['boat_license'] = {
		label = 'Boating licence',
		weight = 5,
		stack = false,
		close = true,
		consume = 0,
		description = 'Licence to operate boats.',
		client = { image = 'boat_license.svg', export = 'lemon_licenses.showCard' },
	},

	['hunting_license'] = {
		label = 'Hunting licence',
		weight = 5,
		stack = false,
		close = true,
		consume = 0,
		description = 'Season hunting licence.',
		client = { image = 'hunting_license.svg', export = 'lemon_licenses.showCard' },
	},

	['fishing_license'] = {
		label = 'Fishing licence',
		weight = 5,
		stack = false,
		close = true,
		consume = 0,
		description = 'Fishing licence for public waters.',
		client = { image = 'fishing_license.svg', export = 'lemon_licenses.showCard' },
	},

	['fishing_rod'] = {
		label = 'Fishing rod',
		weight = 1200,
		stack = false,
		consume = 0,
		description = 'Carbon rod and reel. Face the water and use it.',
		client = { image = 'fishing_rod.svg', export = 'lemon_wild.useRod' },
	},

	['bait_worm'] = {
		label = 'Worms',
		weight = 20,
		stack = true,
		description = 'Best for lakes and rivers.',
		client = { image = 'bait_worm.svg' },
	},

	['bait_lure'] = {
		label = 'Spinner lure',
		weight = 30,
		stack = true,
		description = 'Works anywhere, best nowhere.',
		client = { image = 'bait_lure.svg' },
	},

	['bait_squid'] = {
		label = 'Squid bait',
		weight = 60,
		stack = true,
		description = 'For the ocean and the big ones.',
		client = { image = 'bait_squid.svg' },
	},

	['meat_venison'] = {
		label = 'Venison',
		weight = 900,
		stack = true,
		description = 'Deer meat. Tagged meat sells to Castillo.',
		client = { image = 'meat_venison.svg' },
	},

	['meat_boar'] = {
		label = 'Boar meat',
		weight = 900,
		stack = true,
		description = 'Wild boar meat.',
		client = { image = 'meat_boar.svg' },
	},

	['meat_rabbit'] = {
		label = 'Rabbit',
		weight = 600,
		stack = true,
		description = 'A whole rabbit, dressed.',
		client = { image = 'meat_rabbit.svg' },
	},

	['pelt_deer'] = {
		label = 'Deer hide',
		weight = 1500,
		stack = false,
		description = 'A deer hide.',
		client = { image = 'pelt_deer.svg' },
	},

	['pelt_boar'] = {
		label = 'Boar hide',
		weight = 1500,
		stack = false,
		description = 'A boar hide.',
		client = { image = 'pelt_boar.svg' },
	},

	['pelt_coyote'] = {
		label = 'Coyote pelt',
		weight = 1200,
		stack = false,
		description = 'A coyote pelt.',
		client = { image = 'pelt_coyote.svg' },
	},

	['pelt_mtlion'] = {
		label = 'Mountain lion pelt',
		weight = 2000,
		stack = false,
		description = 'A mountain lion pelt. Protected species.',
		client = { image = 'pelt_mtlion.svg' },
	},

	['fish_trout'] = {
		label = 'Rainbow trout',
		weight = 1500,
		stack = false,
		description = 'Fresh rainbow trout.',
		client = { image = 'fish_trout.svg' },
	},

	['fish_bass'] = {
		label = 'Largemouth bass',
		weight = 1500,
		stack = false,
		description = 'Fresh largemouth bass.',
		client = { image = 'fish_bass.svg' },
	},

	['fish_catfish'] = {
		label = 'Catfish',
		weight = 1500,
		stack = false,
		description = 'Fresh catfish.',
		client = { image = 'fish_catfish.svg' },
	},

	['fish_carp'] = {
		label = 'Carp',
		weight = 1500,
		stack = false,
		description = 'Fresh carp.',
		client = { image = 'fish_carp.svg' },
	},

	['fish_sturgeon'] = {
		label = 'White sturgeon',
		weight = 1500,
		stack = false,
		description = 'Fresh white sturgeon.',
		client = { image = 'fish_sturgeon.svg' },
	},

	['fish_mackerel'] = {
		label = 'Mackerel',
		weight = 1500,
		stack = false,
		description = 'Fresh mackerel.',
		client = { image = 'fish_mackerel.svg' },
	},

	['fish_seabass'] = {
		label = 'White sea bass',
		weight = 1500,
		stack = false,
		description = 'Fresh white sea bass.',
		client = { image = 'fish_seabass.svg' },
	},

	['fish_flounder'] = {
		label = 'Halibut',
		weight = 1500,
		stack = false,
		description = 'Fresh halibut.',
		client = { image = 'fish_flounder.svg' },
	},

	['fish_stripedbass'] = {
		label = 'Striped bass',
		weight = 1500,
		stack = false,
		description = 'Fresh striped bass.',
		client = { image = 'fish_stripedbass.svg' },
	},

	['fish_tuna'] = {
		label = 'Bluefin tuna',
		weight = 1500,
		stack = false,
		description = 'Fresh bluefin tuna.',
		client = { image = 'fish_tuna.svg' },
	},

	['fish_mahimahi'] = {
		label = 'Mahi-mahi',
		weight = 1500,
		stack = false,
		description = 'Fresh mahi-mahi.',
		client = { image = 'fish_mahimahi.svg' },
	},

	['fish_swordfish'] = {
		label = 'Swordfish',
		weight = 1500,
		stack = false,
		description = 'Fresh swordfish.',
		client = { image = 'fish_swordfish.svg' },
	},

	['fish_shark'] = {
		label = 'Great white shark',
		weight = 1500,
		stack = false,
		description = 'Fresh great white shark.',
		client = { image = 'fish_shark.svg' },
	},

	['gun_cleaning_kit'] = {
		label = 'Gun cleaning kit',
		weight = 400,
		consume = 0,
		description = 'Rods, patches and oil. Hold a gun and use this to clean it.',
		client = { image = 'gun_cleaning_kit.svg', export = 'lemon_guns.cleanKit' },
	},

	['handcuffs'] = {
		label = 'Handcuffs',
		weight = 300,
		description = 'Hinged steel cuffs. Department issue.',
		client = { image = 'handcuffs.svg' },
	},

	['evidence_bag'] = {
		label = 'Evidence bag',
		weight = 10,
		description = 'Tamper-evident bag. Seal it, sign it, log it.',
		client = { image = 'evidence_bag.svg' },
	},

	['evidence'] = {
		label = 'Evidence',
		weight = 50,
		stack = false,
		description = 'A sealed evidence bag. Take it to the lab.',
		client = { image = 'evidence.svg' },
	},

	['tourniquet'] = {
		label = 'Tourniquet',
		weight = 90,
		description = 'Windlass tourniquet. Stops a limb bleed. Write the time on it.',
		client = { image = 'tourniquet.svg' },
	},

	['splint'] = {
		label = 'Splint',
		weight = 200,
		description = 'Mouldable aluminium splint for a broken arm or leg.',
		client = { image = 'splint.svg' },
	},

	['naloxone'] = {
		label = 'Naloxone',
		weight = 40,
		description = 'Nasal spray. Reverses an opioid overdose.',
		client = { image = 'naloxone.svg' },
	},

	['iv_kit'] = {
		label = 'IV kit',
		weight = 600,
		description = 'Cannula, giving set and a litre of saline. Paramedics only.',
		client = { image = 'iv_kit.svg' },
	},

	['medbag'] = {
		label = 'Medic bag',
		weight = 3500,
		stack = false,
		description = 'Pillbox EMS kit: BP cuff, pulse oximeter, small oxygen cylinder, aspirin. Stays at the hospital when you clock off.',
		client = { image = 'medbag.svg' },
	},

	['aed'] = {
		label = 'AED',
		weight = 2500,
		stack = false,
		description = 'Automated external defibrillator. Pads on, stand clear.',
		client = { image = 'aed.svg' },
	},

	-- [LEMON PATCH] lemon_crime: flashed into a VPN dongle on Lester's computer (El Burro Heights)
	['usb_blank'] = {
		label = 'Blank USB stick',
		weight = 30,
		stack = true,
		description = 'Eight gigabytes of nothing, still in the shrink wrap.',
		client = { image = 'usb_blank.svg' },
	},

	['vpn'] = {
		label = 'VPN dongle',
		weight = 40,
		stack = false,
		description = "A scuffed USB stick with a blinking light. Your phone can reach places it shouldn't.",
		client = { image = 'vpn.svg' },
	},

	['phone'] = {
		label = 'Phone',
		weight = 190,
		stack = false,
		consume = 0,
		client = {
			add = function(total)
				if total > 0 then
					pcall(function() return exports.npwd:setPhoneDisabled(false) end)
				end
			end,

			remove = function(total)
				if total < 1 then
					pcall(function() return exports.npwd:setPhoneDisabled(true) end)
				end
			end
		}
	},

	['money'] = {
		label = 'Money',
	},

	['mustard'] = {
		label = 'Mustard',
		weight = 500,
		client = {
			status = { hunger = 25000, thirst = 25000 },
			anim = { dict = 'mp_player_intdrink', clip = 'loop_bottle' },
			prop = { model = `prop_food_mustard`, pos = vec3(0.01, 0.0, -0.07), rot = vec3(1.0, 1.0, -1.5) },
			usetime = 2500,
			notification = 'You.. drank mustard'
		}
	},

	['water'] = {
		label = 'Water',
		weight = 500,
		client = {
			status = { thirst = 200000 },
			anim = { dict = 'mp_player_intdrink', clip = 'loop_bottle' },
			prop = { model = `prop_ld_flow_bottle`, pos = vec3(0.03, 0.03, 0.02), rot = vec3(0.0, 0.0, -1.5) },
			usetime = 2500,
			cancel = true,
			notification = 'You drank some refreshing water'
		}
	},

	['radio'] = {
		label = 'Radio',
		weight = 1000,
		stack = false,
		allowArmed = true,
		description = 'A handheld radio. Use it to tune; Caps Lock to talk.',
		client = { export = 'lemon_radio.use' },
	},

	-- [LEMON PATCH] lemon_ems kit: a folding wheelchair and crutches (supply cabinet; medics hand them to patients)
	['wheelchair'] = {
		label = 'Wheelchair',
		weight = 6000,
		stack = false,
		description = 'Folding. Use it to set it down; anyone can sit in it or push it.',
		client = { image = 'wheelchair.svg', export = 'lemon_ems.useWheelchair' },
	},

	['crutches'] = {
		label = 'Crutches',
		weight = 1500,
		stack = false,
		description = 'Use to take them up or put them down. With a bad leg you walk instead of limping.',
		client = { image = 'crutches.svg', export = 'lemon_ems.useCrutches' },
	},

	-- [LEMON PATCH] lemon_police restraint for everyone: zipties (hardware store) and a head bag
	['zipties'] = {
		label = 'Zipties',
		weight = 50,
		description = 'Heavy-duty cable ties. One pair per use. A knife cuts them.',
		client = { image = 'zipties.svg' },
	},

	['head_bag'] = {
		label = 'Cloth sack',
		weight = 200,
		description = 'A plain cloth sack. Fits over a head.',
		client = { image = 'head_bag.svg' },
	},

	-- [LEMON PATCH] lemon_police scene kit (from a police car's trunk). Placed with a ghost preview.
	['road_cone'] = {
		label = 'Traffic cone',
		weight = 1000,
		description = 'Police issue. Traffic slows down around it.',
		client = { image = 'road_cone.svg', export = 'lemon_police.useScene' },
	},

	['road_barrier'] = {
		label = 'Road barrier',
		weight = 3500,
		stack = true,
		description = 'Police issue. Traffic stops at it.',
		client = { image = 'road_barrier.svg', export = 'lemon_police.useScene' },
	},

	['spike_strip'] = {
		label = 'Spike strip',
		weight = 2500,
		description = 'Police issue. Throw it across the road; tyres burst on anything that crosses.',
		client = { image = 'spike_strip.svg', export = 'lemon_police.useScene' },
	},

	-- [LEMON PATCH] lemon_police batch 3: wheel clamp (armory) and the department camera (scene photos as evidence)
	['wheel_clamp'] = {
		label = 'Wheel clamp',
		weight = 4000,
		description = 'Police issue. Locks a parked car’s wheel until the release fee is paid.',
		client = { image = 'wheel_clamp.svg' },
	},

	['police_camera'] = {
		label = 'Department camera',
		weight = 800,
		stack = false,
		description = 'Police issue. Use it to photograph a scene; every photo is filed as evidence.',
		client = { image = 'police_camera.svg', export = 'lemon_police.useCamera' },
	},

	['press_camera'] = {
		label = 'Press camera',
		weight = 900,
		stack = false,
		description = 'Weazel News issue. Frame it, shoot it, file the best one (Enter).',
		client = { image = 'press_camera.svg', export = 'lemon_weazel.useCamera' },
	},

	['door_ram'] = {
		label = 'Door ram',
		weight = 9000,
		stack = false,
		description = 'Police issue. Forty pounds of argument.',
		client = { image = 'door_ram.svg' },
	},

	['door_key'] = {
		label = 'Key',
		weight = 20,
		stack = false,
		description = 'A door key. A hardware store can cut a copy.',
		client = { image = 'door_key.svg', export = 'lemon_doors.useKey' },
	},

	['radio_battery'] = {
		label = 'Radio battery',
		weight = 150,
		description = 'A spare battery pack. About three hours of talk.',
		client = { image = 'radio_battery.svg' },
		server = { export = 'lemon_radio.useBattery' },
	},

	['armour'] = {
		label = 'Bulletproof Vest',
		weight = 3000,
		stack = false,
		client = {
			anim = { dict = 'clothingshirt', clip = 'try_shirt_positive_d' },
			usetime = 3500
		}
	},

	['clothing'] = {
		label = 'Clothing',
		consume = 0,
	},

	['mastercard'] = {
		label = 'Fleeca Card',
		stack = false,
		weight = 10,
		client = {
			image = 'card_bank.png'
		}
	},

	['scrapmetal'] = {
		label = 'Scrap Metal',
		weight = 80,
	},

	-- lemon_restoration parts (icons: game-icons.net, CC BY 3.0)
	['spark_plugs'] = {
		label = 'Spark plugs',
		weight = 300,
		description = 'A set of four. For a misfire.',
		client = { image = 'spark_plugs.svg' },
	},

	['engine_oil'] = {
		label = 'Engine oil',
		weight = 1000,
		description = 'A quart of 20W-50, the stuff old engines like.',
		client = { image = 'engine_oil.svg' },
	},

	['oil_filter'] = {
		label = 'Oil filter',
		weight = 300,
		description = 'Spin-on filter for a classic block.',
		client = { image = 'oil_filter.svg' },
	},

	['brake_pads'] = {
		label = 'Brake pads',
		weight = 1200,
		description = 'A full set for one axle pair.',
		client = { image = 'brake_pads.svg' },
	},

	['sandpaper'] = {
		label = 'Sandpaper',
		weight = 50,
		description = 'Wet-and-dry sheets, coarse to fine.',
		client = { image = 'sandpaper.svg' },
	},

	['body_filler'] = {
		label = 'Body filler',
		weight = 900,
		description = 'A tin of filler and hardener.',
		client = { image = 'body_filler.svg' },
	},

	['paint_can'] = {
		label = 'Paint',
		weight = 1200,
		description = 'Mixed to the colour on the job card.',
		client = { image = 'paint_can.svg' },
	},

	['polish_compound'] = {
		label = 'Polishing compound',
		weight = 400,
		description = 'Cutting compound for a mirror finish.',
		client = { image = 'polish_compound.svg' },
	},

	-- lemon_drugs (weed)
	['weed_seed'] = {
		label = 'Weed seeds',
		weight = 5,
		stack = true,
		close = true,
		description = 'Seeds from Dusty. Plant them in a pot with soil.',
	},
	['weed_branch'] = {
		label = 'Wet weed branch',
		weight = 300,
		stack = false,
		close = true,
		description = 'Fresh off the plant. Hang it on a drying rack.',
	},
	['weed_dry'] = {
		label = 'Dried buds',
		weight = 150,
		stack = false,
		close = true,
		description = 'Dry and ready to trim at a table.',
	},
	['weed_bag'] = {
		label = 'Bag of weed',
		weight = 20,
		stack = false,
		close = true,
		description = 'A bag with a name on it.',
		client = { export = 'lemon_drugs.useBag' },
	},
	['weed_brick'] = {
		label = 'Sealed brick',
		weight = 500,
		stack = false,
		close = true,
		description = 'A pound, vacuum-sealed. No smell.',
	},
	['joint'] = {
		label = 'Joint',
		weight = 2,
		stack = true,
		close = true,
		description = 'Rolled.',
		client = { export = 'lemon_drugs.useDrug' },
	},
	['rolling_papers'] = {
		label = 'Rolling papers',
		weight = 5,
		stack = true,
		close = true,
		description = 'A pack of papers.',
	},
	['weed_pot'] = {
		label = 'Plant pot',
		weight = 800,
		stack = true,
		close = true,
		description = 'Use it to place it. Needs a bag of soil.',
		client = { export = 'lemon_drugs.place' },
	},
	['soil_bag'] = {
		label = 'Bag of soil',
		weight = 2500,
		stack = true,
		close = true,
		description = 'Potting soil. One fills one pot.',
	},
	['grow_lamp'] = {
		label = 'Grow lamp',
		weight = 2200,
		stack = true,
		close = true,
		description = 'Use it to hang it. Height matters.',
		client = { export = 'lemon_drugs.place' },
	},
	['grow_fan'] = {
		label = 'Floor fan',
		weight = 3000,
		stack = true,
		close = true,
		description = 'Moves air: fewer bugs, less smell.',
		client = { export = 'lemon_drugs.place' },
	},
	['watering_can'] = {
		label = 'Watering can',
		weight = 600,
		stack = true,
		close = true,
		description = 'For tending a grow.',
	},
	['weed_scissors'] = {
		label = 'Trimming scissors',
		weight = 150,
		stack = true,
		close = true,
		description = 'For the harvest and the table.',
	},
	['weed_scale'] = {
		label = 'Pocket scale',
		weight = 300,
		stack = true,
		close = true,
		description = 'Weighs to a tenth of a gram.',
	},
	['baggies'] = {
		label = 'Baggies',
		weight = 50,
		stack = true,
		close = true,
		description = 'Small zip bags. One per bag you pack.',
	},
	['drying_rack'] = {
		label = 'Drying rack',
		weight = 4000,
		stack = true,
		close = true,
		description = 'Use it to set it up. Hang branches to dry.',
		client = { export = 'lemon_drugs.place' },
	},
	['trim_table'] = {
		label = 'Trimming table',
		weight = 9000,
		stack = true,
		close = true,
		description = 'Use it to set it up. Two seats.',
		client = { export = 'lemon_drugs.place' },
	},
	['pill_pad'] = {
		label = 'Prescription pad',
		weight = 150,
		stack = false,
		close = true,
		description = 'Blank prescription sheets. Use it to forge a script.',
		client = { export = 'lemon_drugs.usePad' },
	},
	['pill_script'] = {
		label = 'Prescription',
		weight = 5,
		stack = false,
		close = true,
		description = 'A signed prescription. Hand it over at a QuikPharma counter.',
	},
	['pills_bottle'] = {
		label = 'Pill bottle',
		weight = 80,
		stack = false,
		close = true,
		description = 'Real tablets, filled at a pharmacy.',
		client = { export = 'lemon_drugs.useDrug' },
	},
	['pills_bag'] = {
		label = 'Bag of pills',
		weight = 20,
		stack = false,
		close = true,
		description = 'Ten pressed pills with a mark on them.',
		client = { export = 'lemon_drugs.useDrug' },
	},
	['pill_box'] = {
		label = 'Box of pills',
		weight = 1200,
		stack = false,
		close = true,
		description = 'Five hundred pressed pills, sealed.',
	},
	['pill_filler'] = {
		label = 'Pill filler',
		weight = 200,
		stack = true,
		close = true,
		description = 'Binder powder. Stretches ten pills.',
	},
	['pad_paper'] = {
		label = 'Pad paper',
		weight = 300,
		stack = true,
		close = true,
		description = 'A ream of prescription paper. One pad on a printing press.',
	},
	['pill_press'] = {
		label = 'Pill press',
		weight = 9000,
		stack = true,
		close = true,
		description = 'Use it to set it up indoors.',
		client = { export = 'lemon_drugs.place' },
	},
	['print_press'] = {
		label = 'Printing press',
		weight = 25000,
		stack = true,
		close = true,
		description = 'Use it to set it up indoors. Prints prescription pads.',
		client = { export = 'lemon_drugs.place' },
	},
	['meth_pseudo'] = {
		label = 'Cold medicine',
		weight = 60,
		stack = true,
		close = true,
		description = 'A box of pseudoephedrine tablets. The pharmacist wrote your name down.',
	},
	['meth_jug'] = {
		label = 'Empty jug',
		weight = 500,
		stack = true,
		close = true,
		description = 'A heavy plastic jug with a screw cap. For ammonia.',
	},
	['meth_ammonia'] = {
		label = 'Jug of ammonia',
		weight = 4500,
		stack = false,
		close = true,
		description = 'Anhydrous ammonia off a farm tank. Frosted, stinking.',
	},
	['meth_lithium'] = {
		label = 'Lithium strips',
		weight = 100,
		stack = true,
		close = true,
		description = 'Peeled out of batteries. Two per cook.',
	},
	['meth_lab'] = {
		label = 'Lab kit',
		weight = 15000,
		stack = true,
		close = true,
		description = 'A table, glassware and a burner. Use it to set it up indoors.',
		client = { export = 'lemon_drugs.place' },
	},
	['meth_tray'] = {
		label = 'Tray of meth',
		weight = 1200,
		stack = false,
		close = true,
		description = 'A tray of crystal setting. Break it at the lab.',
	},
	['meth_bag'] = {
		label = 'Bag of crystal',
		weight = 10,
		stack = false,
		close = true,
		description = 'Glass shards in a baggie, your brand on it.',
		client = { export = 'lemon_drugs.useDrug' },
	},
	['coke_brick'] = {
		label = 'Brick of cocaine',
		weight = 300,
		stack = false,
		close = true,
		description = 'A taped brick, 250 g give or take.',
	},
	['coke_cut'] = {
		label = 'Tub of cut',
		weight = 150,
		stack = true,
		close = true,
		description = 'White powder that is not cocaine. A tub cuts a brick by a quarter.',
	},
	['coke_bag'] = {
		label = 'Bag of cocaine',
		weight = 5,
		stack = false,
		close = true,
		description = 'A folded baggie, your brand on it.',
		client = { export = 'lemon_drugs.useDrug' },
	},
	['coke_table'] = {
		label = 'Coke table',
		weight = 12000,
		stack = true,
		close = true,
		description = 'A steel table, a mirror, scales. Use it to set it up indoors.',
		client = { export = 'lemon_drugs.place' },
	},
	['coke_press'] = {
		label = 'Brick press',
		weight = 8000,
		stack = true,
		close = true,
		description = 'A hydraulic jack and a mould. Keep it on you at the coke table to re-rock bricks.',
	},
	['coke_manifest'] = {
		label = 'Leaked manifest',
		weight = 10,
		stack = false,
		close = true,
		description = 'A photocopied bill of lading. One container number is circled.',
	},
	['flare_pot'] = {
		label = 'Flare pot',
		weight = 600,
		stack = true,
		close = true,
		description = 'A road flare in a weighted pot. For lighting a dirt strip.',
		client = { export = 'lemon_drugs.flarePot' },
	},
	['burner'] = {
		label = 'Burner',
		weight = 350,
		stack = false,
		close = true,
		description = 'A pawn-shop e-reader. Everything about the trade goes through it.',
		client = { export = 'lemon_drugs.useBurner' },
	},
	['plant_food'] = {
		label = 'Plant food',
		weight = 400,
		stack = true,
		close = true,
		description = 'Nutrients for one plant, about a day of feeding. Look at a plant and feed it.',
	},
	['vacuum_sealer'] = {
		label = 'Vacuum sealer',
		weight = 2500,
		stack = true,
		close = true,
		description = 'Seals 16 ounces into a brick.',
	},

	-- [LEMON PATCH] lemon_mechanic parts and the scanner (icons: game-icons.net, CC BY 3.0)
	['car_tyre'] = {
		label = 'Tyre',
		weight = 9000,
		description = 'A new road tyre. Comes in fours.',
		client = { image = 'car_tyre.svg' },
	},

	['car_battery'] = {
		label = 'Car battery',
		weight = 14000,
		description = 'A 12 V battery. Negative off first.',
		client = { image = 'car_battery.svg' },
	},

	['catalytic_converter'] = {
		label = 'Catalytic converter',
		weight = 6000,
		stack = false,
		description = 'Cut from under a car. There\'s platinum in there, and people who pay for it.',
		client = { image = 'catalytic_converter.svg' },
	},

	['clutch_kit'] = {
		label = 'Clutch kit',
		weight = 6000,
		description = 'Plate, cover and release bearing.',
		client = { image = 'clutch_kit.svg' },
	},

	['suspension_kit'] = {
		label = 'Suspension kit',
		weight = 8000,
		description = 'Struts, springs and bushes for one car.',
		client = { image = 'suspension_kit.svg' },
	},

	['engine_kit'] = {
		label = 'Engine rebuild kit',
		weight = 12000,
		description = 'Gaskets, rings, bearings and a lot of hope.',
		client = { image = 'engine_kit.svg' },
	},

	['body_panel'] = {
		label = 'Body panel',
		weight = 7000,
		description = 'A primed replacement panel.',
		client = { image = 'body_panel.svg' },
	},

	['obd_scanner'] = {
		label = 'OBD scanner',
		weight = 600,
		stack = false,
		description = 'Plugs in under the dash and reads the fault codes. A mechanic\'s tool.',
		client = { image = 'obd_scanner.svg' },
	},

	['mdt_tablet'] = {
		label = 'Department tablet',
		weight = 700,
		stack = false,
		close = true,
		description = 'Roster, ranks, applications and the department\'s systems. Issued when you clock on.',
		client = { image = 'mdt_tablet.svg', export = 'lemon_departments.useTablet' },
	},

	-- lemon_gangs
	['spray_can'] = {
		label = 'Spray can',
		weight = 400,
		stack = false,
		consume = 0,
		description = 'Rattle it, face a wall. About five tags in it.',
		client = { image = 'spray_can.svg', export = 'lemon_gangs.useSpray' },
	},
}
