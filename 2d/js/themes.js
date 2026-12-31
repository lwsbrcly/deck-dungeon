const THEMES = {

    dungeon: {
        
        name: 'Deck Dungeon',
        description: 'Monsters. Weapons. Potions. Can you escape alive?',

        artwork: {
            logo: '2d/assets/dungeon/logo.png',
            card: '2d/assets/dungeon/card.png',
            back: '2d/assets/dungeon/back.png',
            background: '2d/assets/dungeon/background.png',
            portraits: '2d/assets/dungeon/portraits/',
            portraitCount: 16,
        
            monsters: {
                'clubs_2': '2d/assets/dungeon/monsters/rat.png',
                'clubs_3': '2d/assets/dungeon/monsters/cave_spider.png',
                'clubs_4': '2d/assets/dungeon/monsters/wolf.png',
                'clubs_5': '2d/assets/dungeon/monsters/goblin.png',
                'clubs_6': '2d/assets/dungeon/monsters/something.png',
                'clubs_7': '2d/assets/dungeon/monsters/shaman.png',
                'clubs_8': '2d/assets/dungeon/monsters/bandit.png',
                'clubs_9': '2d/assets/dungeon/monsters/gladiator.png',
                'clubs_10': '2d/assets/dungeon/monsters/dark_wizard.png',
                'clubs_J': '2d/assets/dungeon/monsters/minotaur.png',
                'clubs_Q': '2d/assets/dungeon/monsters/ogre.png',
                'clubs_K': '2d/assets/dungeon/monsters/giant.png',
                'clubs_A': '2d/assets/dungeon/monsters/dragon.png',

                'spades_2': '2d/assets/dungeon/monsters/fog.png',
                'spades_3': '2d/assets/dungeon/monsters/slime.png',
                'spades_4': '2d/assets/dungeon/monsters/ghost.png',
                'spades_5': '2d/assets/dungeon/monsters/skeleton.png',
                'spades_6': '2d/assets/dungeon/monsters/zombie.png',
                'spades_7': '2d/assets/dungeon/monsters/ghoul.png',
                'spades_8': '2d/assets/dungeon/monsters/wraith.png',
                'spades_9': '2d/assets/dungeon/monsters/mummy.png',
                'spades_10': '2d/assets/dungeon/monsters/something.png',
                'spades_J': '2d/assets/dungeon/monsters/vampire.png',
                'spades_Q': '2d/assets/dungeon/monsters/necromancer.png',
                'spades_K': '2d/assets/dungeon/monsters/lich_king.png',
                'spades_A': '2d/assets/dungeon/monsters/bone_dragon.png'
            },
            
            weapons: {
                'diamonds_2': '2d/assets/dungeon/weapons/dagger.png',
                'diamonds_3': '2d/assets/dungeon/weapons/club.png',
                'diamonds_4': '2d/assets/dungeon/weapons/short_sword.png',
                'diamonds_5': '2d/assets/dungeon/weapons/mace.png',
                'diamonds_6': '2d/assets/dungeon/weapons/long_sword.png',
                'diamonds_7': '2d/assets/dungeon/weapons/battle_axe.png',
                'diamonds_8': '2d/assets/dungeon/weapons/warhammer.png',
                'diamonds_9': '2d/assets/dungeon/weapons/great_axe.png',
                'diamonds_10': '2d/assets/dungeon/weapons/greatsword.png',
            },

            food: {
                'hearts_2': '2d/assets/dungeon/food/stale_bread.png',
                'hearts_3': '2d/assets/dungeon/food/sus_mushrooms.png',
                'hearts_4': '2d/assets/dungeon/food/apple.png',
                'hearts_5': '2d/assets/dungeon/food/fresh_bread.png',
                'hearts_6': '2d/assets/dungeon/food/cooked_meats.png',
                'hearts_7': '2d/assets/dungeon/food/roast_chicken.png',
                'hearts_8': '2d/assets/dungeon/food/hearty_stew.png',
                'hearts_9': '2d/assets/dungeon/food/healing_elixir.png',
                'hearts_10': '2d/assets/dungeon/food/magic_potion.png',
            },
        },

        colours: {
            rules: {
                bg: "#19191a",
                panelBg: "#4b4131",
                border: "#d89f3f",
                text: "#CDA655",
                muted: "#000000",
                highlight: "#474b14",
                portraitBg: "#D4C095",
            },
            game: {
                useKeyLines: false,
                cardName: "",
                cardNameKeyline: "",
                playerText: "#000000",
                playerHpText: "#CE0A0A",
                bg: "#19191a",
                border: "#d89f3f",
                text: "#CDA655",
                muted: "#79731B",
                logText: "#CDA655",
                red: "#CE0A0A",
                black: "#000000",
                spades: "#000000",
                clubs: "#000000",
                diamonds: "#CE0A0A",
                hearts: "#CE0A0A",
                redKeyline: "#EBC196",
                blackKeyline: "#A09172",
                spadesKeyline: "#A09172",
                clubsKeyline: "#A09172",
                diamondsKeyline: "#EBC196",
                heartsKeyline: "#EBC196",
                highlight: "#DC8618",
            },
        },


        endGame: {
                win: {
                    title: 'A Heroic Victory!',
                    body: 'You have defeated the monster of the dungeon!'
                },
                lose: {
                    title: 'You Have Fallen',
                    body: 'The dungeon has beaten you, Adventurer. Your quest, and your life, are over.'
                },
                draw: {
                    title: 'A Pyrrhic Victory!',
                    body: 'You struck down the final beast of the dungeon, but took a mortal blow in the process. The dungeon is cleared, though none survived to tell the tale!'
                }
            },

        text: {
            gameTitle: 'DECK DUNGEON',
            location: 'Dungeon',
            monster: 'Monster',
            weapon: 'Weapon',
            potion: 'Food',
            hpLabel: 'HP',
            equip: 'equips',
            discard: 'discards',
            fight: 'swings their weapon at',
            fist: 'enters fist fight with',
            heal: 'consumes',
            enter: 'Enters Dungeon weilding',
        },

        actions: {
            monster: { primary: 'Weapon', secondary: 'Fist Fight' },
            weapon: { primary: 'Equip', secondary: 'Discard' },
            consumable: { primary: 'Consume', secondary: 'Discard' },
        },

        cards: {
            monsters: {
                clubs: {
                    2: 'Rat', 3: 'Cave Spider', 4: 'Wolf', 5: 'Goblin',
                    6: 'Orc', 7: 'Shaman', 8: 'Bandit', 9: 'Gladiator',
                    10: 'Dark Wizard', J: 'Minotaur', Q: 'Ogre', K: 'Giant', A: 'Dragon'
                },
                spades: {
                    2: 'Spooky Fog', 3: 'Slime', 4: 'Ghost', 5: 'Skeleton',
                    6: 'Zombie', 7: 'Ghoul', 8: 'Wraith', 9: 'Mummy',
                    10: 'Flesh Golem', J: 'Vampire', Q: 'Necromancer', K: 'Lich King', A: 'Bone Dragon'
                }
            },
            weapons: {
                diamonds: {
                    2: { name: 'Dagger', animation: 'melee' }, 3: { name: 'Club', animation: 'melee' }, 
                    4: { name: 'Short Sword', animation: 'melee' }, 5: { name: 'Mace', animation: 'melee' },
                    6: { name: 'Longsword', animation: 'melee' }, 7: { name: 'Battle Axe', animation: 'melee' }, 
                    8: { name: 'Warhammer', animation: 'melee' }, 9: { name: 'Great Axe', animation: 'melee' }, 
                    10: { name: 'Greatsword', animation: 'melee' }
                }
            },
            potions: {
                hearts: {
                    2: { name: 'Stale Bread', animation: 'eat' }, 3: { name: 'Sus Mushrooms', animation: 'eat' }, 
                    4: { name: 'Apple', animation: 'eat' }, 5: { name: 'Fresh Bread', animation: 'eat' },
                    6: { name: 'Cooked Meats', animation: 'eat' }, 7: { name: 'Roast Chicken', animation: 'eat' }, 
                    8: { name: 'Hearty Stew', animation: 'eat' }, 9: { name: 'Healing Elixir', animation: 'drink' }, 
                    10: { name: 'Magic Potion', animation: 'drink' }
                }
            }
        }
    },
    shaun: {
        
        name: 'Shaun of the Deck',
        description: 'Go to the Winchester, have a nice cold pint, and wait for all of this to blow over.',

        artwork: {
            logo: '2d/assets/shaun/logo.png',
            card: '2d/assets/shaun/card.png',
            back: '2d/assets/shaun/back.png',
            background: '2d/assets/shaun/background.png',
            portraits: '2d/assets/shaun/portraits/',
            portraitCount: 20,

            monsters: {
                'clubs_2': '2d/assets/shaun/monsters/jill.png',
                'clubs_3': '2d/assets/shaun/monsters/derek.png',
                'clubs_4': '2d/assets/shaun/monsters/spinster.png',
                'clubs_5': '2d/assets/shaun/monsters/noel.png',
                'clubs_6': '2d/assets/shaun/monsters/danny.png',
                'clubs_7': '2d/assets/shaun/monsters/snakehips.png',
                'clubs_8': '2d/assets/shaun/monsters/nelson.png',
                'clubs_9': '2d/assets/shaun/monsters/mary.png',
                'clubs_10': '2d/assets/shaun/monsters/trish.png',
                'clubs_J': '2d/assets/shaun/monsters/john.png',
                'clubs_Q': '2d/assets/shaun/monsters/barbara.png',
                'clubs_K': '2d/assets/shaun/monsters/philip.png',
                'clubs_A': '2d/assets/shaun/monsters/pete.png',
                'spades_2': '2d/assets/shaun/monsters/football_kid.png',
                'spades_3': '2d/assets/shaun/monsters/groom.png',
                'spades_4': '2d/assets/shaun/monsters/homeless.png',
                'spades_5': '2d/assets/shaun/monsters/shopkeeper.png',
                'spades_6': '2d/assets/shaun/monsters/hoodie.png',
                'spades_7': '2d/assets/shaun/monsters/youth.png',
                'spades_8': '2d/assets/shaun/monsters/courier.png',
                'spades_9': '2d/assets/shaun/monsters/stalker.png',
                'spades_10': '2d/assets/shaun/monsters/white_lies.png',
                'spades_J': '2d/assets/shaun/monsters/pigeon_guy.png',
                'spades_Q': '2d/assets/shaun/monsters/florist.png',
                'spades_K': '2d/assets/shaun/monsters/white_eyes.png',
                'spades_A': '2d/assets/shaun/monsters/twins.png',
            },

            weapons: {
                'diamonds_2': '2d/assets/shaun/weapons/vinyl.png',
                'diamonds_3': '2d/assets/shaun/weapons/darts.png',
                'diamonds_4': '2d/assets/shaun/weapons/swingball.png',
                'diamonds_5': '2d/assets/shaun/weapons/golf_club.png',
                'diamonds_6': '2d/assets/shaun/weapons/hockey_stick.png',
                'diamonds_7': '2d/assets/shaun/weapons/pool_cue.png',
                'diamonds_8': '2d/assets/shaun/weapons/spade.png',
                'diamonds_9': '2d/assets/shaun/weapons/cricket_bat.png',
                'diamonds_10': '2d/assets/shaun/weapons/winchester.png',
            },

            food: {
                'hearts_2': '2d/assets/shaun/food/peanuts.png',
                'hearts_3': '2d/assets/shaun/food/fish.png',
                'hearts_4': '2d/assets/shaun/food/guinness.png',
                'hearts_5': '2d/assets/shaun/food/coke.png',
                'hearts_6': '2d/assets/shaun/food/toastie.png',
                'hearts_7': '2d/assets/shaun/food/pint.png',
                'hearts_8': '2d/assets/shaun/food/meat_pie.png',
                'hearts_9': '2d/assets/shaun/food/pork_scratchings.png',
                'hearts_10': '2d/assets/shaun/food/cornetto.png',
            },
        },

        colours: {
            rules: {
                bg: "#19191a",
                panelBg: "#972B1E",
                border: "#E88B20",
                text: "#EFD3AE",
                muted: "#000000",
                highlight: "#C86801",
                portraitBg: "#D8C2A2",
            },
            game: {
                useKeyLines: true,
                cardName: "",
                cardNameKeyline: "",
                playerText: "#000000",
                playerHpText: "#000000",
                bg: "#19191a",
                border: "#e48a41",
                text: "#efcfa6",
                muted: "#b0181c",
                logText: "#efcfa6",
                red: "#b0181c",
                black: "#000000",
                spades: "#000000",
                clubs: "#000000",
                diamonds: "#b0181c",
                hearts: "#b0181c",
                redKeyline: "#e4c087",
                blackKeyline: "#e4c087",
                spadesKeyline: "#e4c087",
                clubsKeyline: "#e4c087",
                diamondsKeyline: "#e4c087",
                heartsKeyline: "#e4c087",
                highlight: "#fbcb3e",
            },
        },


        endGame: {
                win: {
                    title: 'You survived!',
                    body: 'The army arrived and averted the apocolypse!'
                },
                lose: {
                    title: 'You got bitten!',
                    body: 'You\'ve been turned into a zombie. Hope you get a nice job somewhere, at least.'
                },
                draw: {
                    title: 'You\'ve got red on you!',
                    body: 'You killed all the zombies, but became one yourself. Hope it was all worth it!'
                }
            },

        text: {
            gameTitle: 'Shaun of the Deck',
            location: 'The Pub',
            monster: 'Zombie',
            weapon: 'Weapon',
            potion: 'Food',
            hpLabel: 'HP',
            equip: 'grabs',
            discard: 'chucks',
            fight: 'whacks',
            fist: 'tussles with',
            heal: 'consumes',
            flee: 'Ran for it',
            enter: 'Heads out, armed with',
        },

        actions: {
            monster: { primary: 'Bash', secondary: 'Heroics' },
            weapon: { primary: 'Grab', secondary: 'Chuck' },
            consumable: { primary: 'Snack', secondary: 'Chuck' },
        },

        cards: {
            monsters: {
                clubs: {
                    2: 'Jill', 3: 'Derek', 4: 'Spinster', 5: 'Noel',
                    6: 'Danny', 7: 'Snakehips', 8: 'Nelson', 9: 'Mary',
                    10: 'Trish', J: 'John', Q: 'Barbara', K: 'Philip', A: 'Pete'
                },
                spades: {
                    2: 'Football Kid', 3: 'Groom', 4: 'Homeless', 5: 'Shopkeeper',
                    6: 'Hoodie', 7: 'Youth', 8: 'Courier', 9: 'Stalker',
                    10: 'White Lies', J: 'Pigeon Guy', Q: 'Florist', K: 'White Eyes', A: 'The Twins'
                }
            },
            weapons: {
                diamonds: {
                    2: { name: 'Vinyl Record', animation: 'thrown' }, 3: { name: 'Darts', animation: 'thrown' }, 
                    4: { name: 'Swingball', animation: 'melee' }, 5: { name: 'Golf Club', animation: 'melee' },
                    6: { name: 'Hockey Stick', animation: 'melee' }, 7: { name: 'Pool Cue', animation: 'melee' }, 
                    8: { name: 'Spade', animation: 'melee' }, 9: { name: 'Cricket Bat', animation: 'melee' }, 
                    10: { name: 'Winchester', animation: 'ranged' }
                }
            },
            potions: {
                hearts: {
                    2: { name: 'Peanuts', animation: 'eat' }, 3: { name: 'Fulci\'s Fish', animation: 'eat' },
                    4: { name: 'Guinness', animation: 'drink' }, 5: { name: 'Regular Coke', animation: 'drink' },
                    6: { name: 'Toastie', animation: 'eat' }, 7: { name: 'Cold Pint', animation: 'drink' }, 
                    8: { name: 'Meat Pie', animation: 'eat' }, 9: { name: 'Pork Scratchings', animation: 'eat' }, 
                    10: { name: 'Cornetto', animation: 'eat' }
                }
            }
        }
    },
    space: {
        
        name: 'Space Deck',
        description: 'You dock your mercenary ship and enter the derelict freighter. Wait. Something\'s moving...',

        artwork: {
            logo: '2d/assets/space/logo.png',
            card: '2d/assets/space/card.png',
            back: '2d/assets/space/back.png',
            background: '2d/assets/space/background.png',
            portraits: '2d/assets/space/portraits/',
            portraitCount: 16,
            
            monsters: {
                'clubs_2': '2d/assets/space/monsters/2C.png',
                'clubs_3': '2d/assets/space/monsters/3C.png',
                'clubs_4': '2d/assets/space/monsters/4C.png',
                'clubs_5': '2d/assets/space/monsters/5C.png',
                'clubs_6': '2d/assets/space/monsters/6C.png',
                'clubs_7': '2d/assets/space/monsters/7C.png',
                'clubs_8': '2d/assets/space/monsters/8C.png',
                'clubs_9': '2d/assets/space/monsters/9C.png',
                'clubs_10': '2d/assets/space/monsters/10C.png',
                'clubs_J': '2d/assets/space/monsters/JC.png',
                'clubs_Q': '2d/assets/space/monsters/QC.png',
                'clubs_K': '2d/assets/space/monsters/KC.png',
                'clubs_A': '2d/assets/space/monsters/AC.png',
        
                'spades_2': '2d/assets/space/monsters/2S.png',
                'spades_3': '2d/assets/space/monsters/3S.png',
                'spades_4': '2d/assets/space/monsters/4S.png',
                'spades_5': '2d/assets/space/monsters/5S.png',
                'spades_6': '2d/assets/space/monsters/6S.png',
                'spades_7': '2d/assets/space/monsters/7S.png',
                'spades_8': '2d/assets/space/monsters/8S.png',
                'spades_9': '2d/assets/space/monsters/9S.png',
                'spades_10': '2d/assets/space/monsters/10S.png',
                'spades_J': '2d/assets/space/monsters/JS.png',
                'spades_Q': '2d/assets/space/monsters/QS.png',
                'spades_K': '2d/assets/space/monsters/KS.png',
                'spades_A': '2d/assets/space/monsters/AS.png'
            },
            
            weapons: {
                'diamonds_2': '2d/assets/space/weapons/2.png',
                'diamonds_3': '2d/assets/space/weapons/3.png',
                'diamonds_4': '2d/assets/space/weapons/4.png',
                'diamonds_5': '2d/assets/space/weapons/5.png',
                'diamonds_6': '2d/assets/space/weapons/6.png',
                'diamonds_7': '2d/assets/space/weapons/7.png',
                'diamonds_8': '2d/assets/space/weapons/8.png',
                'diamonds_9': '2d/assets/space/weapons/9.png',
                'diamonds_10': '2d/assets/space/weapons/10.png',
            },

            food: {
                'hearts_2': '2d/assets/space/food/2.png',
                'hearts_3': '2d/assets/space/food/3.png',
                'hearts_4': '2d/assets/space/food/4.png',
                'hearts_5': '2d/assets/space/food/5.png',
                'hearts_6': '2d/assets/space/food/6.png',
                'hearts_7': '2d/assets/space/food/7.png',
                'hearts_8': '2d/assets/space/food/8.png',
                'hearts_9': '2d/assets/space/food/9.png',
                'hearts_10': '2d/assets/space/food/10.png',
            },
        },

        colours: {
            rules: {
                bg: "#19191a",
                panelBg: "#2b292b",
                border: "#853237",
                text: "#F4C61F",
                muted: "#00000",
                highlight: "#22618F ",
                portraitBg: "#20272E",
            },
            game: {
                useKeyLines: true,
                cardName: "",
                cardNameKeyline: "",
                playerText: "#000000",
                playerHpText: "#000000",
                bg: "#19191a",
                border: "#a6711f",
                text: "#fd2f20",
                muted: "#a6711f",
                logText: "#52d65b",
                spades: "#000000",
                clubs: "#000000",
                diamonds: "#3DCBFE",
                hearts: "#fd2f20",
                redKeyline: "#e7bdb1",
                blackKeyline: "#A89F95",
                spadesKeyline: "#A89F95",
                clubsKeyline: "#A89F95",
                diamondsKeyline: "#0234F7",
                heartsKeyline: "#e7bdb1",
                highlight: "#52d65b",
            },
        },


        endGame: {
                win: {
                    title: 'You have survived!',
                    body: 'Time to loot the ship of any worthy cargo, and get the hell out of here!'
                },
                lose: {
                    title: 'You have been enslaved by the hive.',
                    body: 'At least you can rest assured your body will live on to feed hundreds more hideous aliens.'
                },
                draw: {
                    title: 'You put up a good fight!',
                    body: 'The threats are subdued. Too bad you couldn\'t send out that HAZARDOUS SHIP alert to warn the others...!'
                }
            },

        text: {
            gameTitle: 'Space Deck',
            location: 'Derelict Freighter',
            monster: 'Xenomorph',
            weapon: 'Weapon',
            potion: 'Med-kit',
            hpLabel: 'HP',
            equip: 'loads up',
            discard: 'jetisons',
            fight: 'targets',
            fist: 'engages in close combat with',
            heal: 'applies',
            flee: 'Escapes',
            enter: 'Boards ship armed with',
        },

        actions: {
            monster: { primary: 'Target', secondary: 'Engage' },
            weapon: { primary: 'Gear Up', secondary: 'Jettison' },
            consumable: { primary: 'Use', secondary: 'Jettison' },
        },

        cards: {
            monsters: {
                clubs: {
                    2: 'Sporeling', 3: 'Scuttler', 4: 'Drone', 5: 'Stinger',
                    6: 'Skitterer', 7: 'Ravager', 8: 'Stalker', 9: 'Broodguard',
                    10: 'Warrior', J: 'Crusher', Q: 'Matriarch', K: 'Overmind', A: 'Hive Queen'
                },
                spades: {
                    2: 'Sporeling', 3: 'Scuttler', 4: 'Drone', 5: 'Stinger',
                    6: 'Skitterer', 7: 'Ravager', 8: 'Stalker', 9: 'Broodguard',
                    10: 'Warrior', J: 'Crusher', Q: 'Matriarch', K: 'Overmind', A: 'Broodlord'
                }
            },
            weapons: {
                diamonds: {
                    2: { name: 'Combat Knife', animation: 'melee' }, 3: { name: 'Shock Baton', animation: 'melee' },
                    4: { name: 'Scattergun', animation: 'ranged' }, 5: { name: 'Pulse Rifle', animation: 'ranged' },
                    6: { name: 'Plasma Launcher', animation: 'ranged' }, 7: { name: 'Grav Hammer', animation: 'melee' }, 
                    8: { name: 'Arc Cannon', animation: 'ranged' }, 9: { name: 'Sonic Railgun', animation: 'ranged' },
                    10: { name: 'Disruptor™ MkII', animation: 'ranged' }
                }
            },
            potions: {
                hearts: {
                    2: { name: 'Nutrient Gel', animation: 'drink' }, 3: { name: 'Field Rations', animation: 'eat' }, 
                    4: { name: 'Med-Kit', animation: 'use' }, 5: { name: 'Adrenal Shot', animation: 'use' },
                    6: { name: 'Pulse Battery', animation: 'use' }, 7: { name: 'Armour Plate', animation: 'use' }, 
                    8: { name: 'Nanobot Tube', animation: 'use' }, 9: { name: 'Combat Stimulant', animation: 'use' },
                    10: { name: 'MechSuit™', animation: 'use' }
                }
            }
        }
    },
    pirate: {
        
        name: 'All Hands On Deck',
        description: 'Arrgh me hearties! Sail the 7 seas and protect yer booty from the sea folk!',

        artwork: {
            logo: '2d/assets/pirate/logo.png',
            card: '2d/assets/pirate/card.png',
            back: '2d/assets/pirate/back.png',
            background: '2d/assets/pirate/background.png',
            portraits: '2d/assets/pirate/portraits/',
            portraitCount: 16,

            monsters: {
                'clubs_2': '2d/assets/pirate/monsters/C2.png',
                'clubs_3': '2d/assets/pirate/monsters/C3.png',
                'clubs_4': '2d/assets/pirate/monsters/C4.png',
                'clubs_5': '2d/assets/pirate/monsters/C5.png',
                'clubs_6': '2d/assets/pirate/monsters/C6.png',
                'clubs_7': '2d/assets/pirate/monsters/C7.png',
                'clubs_8': '2d/assets/pirate/monsters/C8.png',
                'clubs_9': '2d/assets/pirate/monsters/C9.png',
                'clubs_10': '2d/assets/pirate/monsters/C10.png',
                'clubs_J': '2d/assets/pirate/monsters/CJ.png',
                'clubs_Q': '2d/assets/pirate/monsters/CQ.png',
                'clubs_K': '2d/assets/pirate/monsters/CK.png',
                'clubs_A': '2d/assets/pirate/monsters/CA.png',
        
                'spades_2': '2d/assets/pirate/monsters/S2.png',
                'spades_3': '2d/assets/pirate/monsters/S3.png',
                'spades_4': '2d/assets/pirate/monsters/S4.png',
                'spades_5': '2d/assets/pirate/monsters/S5.png',
                'spades_6': '2d/assets/pirate/monsters/S6.png',
                'spades_7': '2d/assets/pirate/monsters/S7.png',
                'spades_8': '2d/assets/pirate/monsters/S8.png',
                'spades_9': '2d/assets/pirate/monsters/S9.png',
                'spades_10': '2d/assets/pirate/monsters/S10.png',
                'spades_J': '2d/assets/pirate/monsters/SJ.png',
                'spades_Q': '2d/assets/pirate/monsters/SQ.png',
                'spades_K': '2d/assets/pirate/monsters/SK.png',
                'spades_A': '2d/assets/pirate/monsters/SA.png',
            },
            weapons: {
                'diamonds_2': '2d/assets/pirate/weapons/2.png',
                'diamonds_3': '2d/assets/pirate/weapons/3.png',
                'diamonds_4': '2d/assets/pirate/weapons/4.png',
                'diamonds_5': '2d/assets/pirate/weapons/5.png',
                'diamonds_6': '2d/assets/pirate/weapons/6.png',
                'diamonds_7': '2d/assets/pirate/weapons/7.png',
                'diamonds_8': '2d/assets/pirate/weapons/8.png',
                'diamonds_9': '2d/assets/pirate/weapons/9.png',
                'diamonds_10': '2d/assets/pirate/weapons/10.png',
            },
            food: {
                'hearts_2': '2d/assets/pirate/food/2.png',
                'hearts_3': '2d/assets/pirate/food/3.png',
                'hearts_4': '2d/assets/pirate/food/4.png',
                'hearts_5': '2d/assets/pirate/food/5.png',
                'hearts_6': '2d/assets/pirate/food/6.png',
                'hearts_7': '2d/assets/pirate/food/7.png',
                'hearts_8': '2d/assets/pirate/food/8.png',
                'hearts_9': '2d/assets/pirate/food/9.png',
                'hearts_10': '2d/assets/pirate/food/10.png',
            },
        },

        colours: {
            rules: {
                bg: "#19191a",
                panelBg: "#a0723f",
                border: "#6a5a56",
                text: "#ecd7de",
                muted: "#493231",
                highlight: "#117DBD",
                portraitBg: "#B8D8D8",
            },
            game: {
                useKeyLines: true,
                cardName: "",
                cardNameKeyline: "",
                playerText: "#382319",
                playerHpText: "#382319",
                bg: "#19191a",
                border: "#6a5a56",
                text: "#ecd7de",
                muted: "#493231",
                logText: "#493231",
                
                spades: "#000000",
                clubs: "#000000",
                diamonds: "#DE1F1F",
                hearts: "#f9be38",

                spadesKeyline: "#D59851",
                clubsKeyline: "#D59851",
                diamondsKeyline: "#E9BE7D",
                heartsKeyline: "#702d08",
                
                highlight: "#117DBD",
            },
        },


        endGame: {

                win: {

                    title: 'I love gold!',

                    body: 'You\'ve manabed to turn a profit. The drinks are on you tonight!'

                },

                lose: {

                    title: 'Avast, ye be penniless',

                    body: 'You lost it all, you old swindler! Your legacy will be told throughout the ages.'

                },

                draw: {

                    title: 'Well fair\'s fair!',

                    body: 'You win some, you lose some! and money isn\'t everything... luckily for you.'

                }

            },

        text: {
            gameTitle: 'All Hands On Deck',
            location: 'Your Ship',
            monster: 'moneygrabber',
            weapon: 'asset',
            potion: 'funds',
            hpLabel: 'Gold\:',
            equip: 'use',
            discard: 'castaway',
            fight: 'bargains',
            fist: 'pays off',
            heal: 'receives',
            flee: 'Ran for it',
            enter: 'Heads out armed with',
        },

        actions: {
            monster: { primary: 'Bargain', secondary: 'Pay off' },
            weapon: { primary: 'Tactic', secondary: 'Reconsider' },
            consumable: { primary: 'Recieve', secondary: 'Cast Away' },
        },

        cards: {
            monsters: {
                clubs: {
                    2: 'Tavern Keeper', 3: 'Dockhand', 4: 'Street Hustler', 5: 'Shipwright',
                    6: 'Customs Officer', 7: 'Merchant', 8: 'Smuggler', 9: 'Rival Captain',
                    10: 'Corrupt Official', J: 'Bounty Hunter', Q: 'Navy Officer', K: 'Pirate Boss', A: 'Governor'
                },
                spades: {
                    2: 'Tavern Keeper', 3: 'Dockhand', 4: 'Street Hustler', 5: 'Shipwright',
                    6: 'Customs Officer', 7: 'Merchant', 8: 'Smuggler', 9: 'Rival Captain',
                    10: 'Corrupt Official', J: 'Bounty Hunter', Q: 'Navy Officer', K: 'Pirate Boss', A: 'Governor'
                }
            },
            weapons: {
                diamonds: {
                    2: { name: 'Old Map', animation: 'melee' }, 3: { name: 'Pocketwatch', animation: 'melee' },
                    4: { name: 'Fine Rum', animation: 'melee' }, 5: { name: 'Forged Letter', animation: 'melee' },
                    6: { name: 'Bribe', animation: 'melee' }, 7: { name: 'Wit & Charm', animation: 'ranged' },
                    8: { name: 'Threats', animation: 'ranged' }, 9: { name: 'Secret Cove', animation: 'ranged' },
                    10: { name: 'Captain\'s Seal', animation: 'ranged' }
                }
            },
            potions: {
                hearts: {
                    2: { name: 'Loose Change', animation: 'use' }, 3: { name: 'Forgotten Purse', animation: 'use' }, 
                    4: { name: 'Winning Bet', animation: 'use' }, 5: { name: 'Repaid Favour', animation: 'use' },
                    6: { name: 'Salvaged Cargo', animation: 'use' }, 7: { name: 'Hustled Mark', animation: 'use' }, 
                    8: { name: 'Ships Bounty', animation: 'use' }, 9: { name: 'Handsome Payout', animation: 'use' }, 
                    10: { name: 'Buried Treasure', animation: 'use' }
                }
            }
        }
    },
    ninja: {
        
        name: 'Deck of Shadows',
        description: 'Don\'t get caught!',

        artwork: {
            logo: '2d/assets/ninja/logo.png',
            card: '2d/assets/ninja/card.png',
            back: '2d/assets/ninja/back.png',
            background: '2d/assets/ninja/background.png',
            portraits: '2d/assets/ninja/portraits/',
            portraitCount: 16,
        },

        colours: {
            rules: {
                bg: "#19191a",
                panelBg: "#a0723f",
                border: "#6a5a56",
                text: "#ecd7de",
                muted: "#493231",
                highlight: "#1a1a1a",
                portraitBg: "#D8C29A",
            },
            game: {
                useKeyLines: true,
                cardName: "",
                cardNameKeyline: "",
                playerText: "#000000",
                playerHpText: "#000000",
                bg: "#19191a",
                border: "#6a5a56",
                text: "#ecd7de",
                muted: "#493231",
                logText: "#493231",
                red: "#ab0431",
                black: "#000000",
                spades: "#000000",
                clubs: "#000000",
                diamonds: "#ab0431",
                hearts: "#ab0431",
                redKeyline: "#ffffff",
                blackKeyline: "#ffffff",
                spadesKeyline: "#ffffff",
                clubsKeyline: "#ffffff",
                diamondsKeyline: "#ffffff",
                heartsKeyline: "#ffffff",
                highlight: "#1a1a1a",
            },
        },


        endGame: {

                win: {

                    title: 'Quest Successful!',

                    body: 'You have found your way to the Lord\'s inner chamber and stolen back your family heirloom!'

                },

                lose: {

                    title: 'You have been discovered',

                    body: 'Your quest was unsuccessful. Now run back home and train harder for your next attempt!'

                },

                draw: {

                    title: 'You were only one person away!',

                    body: 'You were discovered by the very last guard of the inner chamber. Escape now and return even stealthier, shinobi!'

                }

            },

        text: {
            gameTitle: 'Deck of Shadows',
            location: 'The Shogun\'s Palace',
            monster: 'Guards',
            weapon: 'Skills',
            potion: 'Equipment',
            hpLabel: 'Stealth',
            equip: 'learns',
            discard: 'ignores',
            fight: 'sneaks',
            fist: 'subdues',
            heal: 'consumes',
            flee: 'Ran for it',
            enter: 'Heads out armed with',
        },

        actions: {
            monster: { primary: 'Sneak', secondary: 'Subdue' },
            weapon: { primary: 'Keep', secondary: 'Throw' },
            consumable: { primary: 'Learn', secondary: 'Ignore' },
        },

        cards: {
            monsters: {
                clubs: {
                    2: 'Servant', 3: 'Messenger', 4: 'Guard', 5: 'Archer',
                    6: 'Sentry', 7: 'Captain', 8: 'Guard dog', 9: 'Steward',
                    10: 'Royal Guard', J: 'Heir', Q: 'Courtier', K: 'Chamberlain', A: 'Lord'
                },
                spades: {
                    2: 'Servant', 3: 'Messenger', 4: 'Guard', 5: 'Archer',
                    6: 'Sentry', 7: 'Captain', 8: 'Guard dog', 9: 'Steward',
                    10: 'Royal Guard', J: 'Heir', Q: 'Courtier', K: 'Chamberlain', A: 'Lord'
                }
            },
            weapons: {
                diamonds: {
                    2: { name: 'Sneaking shoes', animation: 'melee' }, 3: { name: 'Face covering', animation: 'melee' },
                    4: { name: 'Hood', animation: 'melee' }, 5: { name: 'Cloth', animation: 'melee' },
                    6: { name: 'Straw Hat', animation: 'melee' }, 7: { name: 'Fire Kit', animation: 'melee' },
                    8: { name: 'Smoke bomb', animation: 'melee' }, 9: { name: 'Disguise', animation: 'melee' },
                    10: { name: 'Grappling Hook', animation: 'melee' }
                }
            },
            potions: {
                hearts: {
                    2: { name: 'Silent walk', animation: 'use' }, 3: { name: 'Keen hearing', animation: 'use' }, 
                    4: { name: 'Trap sense', animation: 'use' }, 5: { name: 'Lock picking', animation: 'use' },
                    6: { name: 'Night vision', animation: 'use' }, 7: { name: 'Cat\'s landing', animation: 'use' }, 
                    8: { name: 'Wall climbing', animation: 'use' }, 9: { name: 'Roof running', animation: 'use' }, 
                    10: { name: 'Shadow agility', animation: 'use' }
                }
            }
        }
    },

    ocean: {
        
        name: 'Ocean Deck',
        description: 'A lovely day for some deep sea exploration!',

        artwork: {
            logo: '2d/assets/ocean/logo.png',
            card: '2d/assets/ocean/card.png',
            back: '2d/assets/ocean/back.png',
            background: '2d/assets/ocean/background.png',
            portraits: '2d/assets/ocean/portraits/',
            portraitCount: 16,
            
            monsters: {
                'clubs_2': '2d/assets/ocean/monsters/C2.png',
                'clubs_3': '2d/assets/ocean/monsters/C3.png',
                'clubs_4': '2d/assets/ocean/monsters/C4.png',
                'clubs_5': '2d/assets/ocean/monsters/C5.png',
                'clubs_6': '2d/assets/ocean/monsters/C6.png',
                'clubs_7': '2d/assets/ocean/monsters/C7.png',
                'clubs_8': '2d/assets/ocean/monsters/C8.png',
                'clubs_9': '2d/assets/ocean/monsters/C9.png',
                'clubs_10': '2d/assets/ocean/monsters/C10.png',
                'clubs_J': '2d/assets/ocean/monsters/CJ.png',
                'clubs_Q': '2d/assets/ocean/monsters/CQ.png',
                'clubs_K': '2d/assets/ocean/monsters/CK.png',
                'clubs_A': '2d/assets/ocean/monsters/CA.png',

                'spades_2': '2d/assets/ocean/monsters/S2.png',
                'spades_3': '2d/assets/ocean/monsters/S3.png',
                'spades_4': '2d/assets/ocean/monsters/S4.png',
                'spades_5': '2d/assets/ocean/monsters/S5.png',
                'spades_6': '2d/assets/ocean/monsters/S6.png',
                'spades_7': '2d/assets/ocean/monsters/S7.png',
                'spades_8': '2d/assets/ocean/monsters/S8.png',
                'spades_9': '2d/assets/ocean/monsters/S9.png',
                'spades_10': '2d/assets/ocean/monsters/S10.png',
                'spades_J': '2d/assets/ocean/monsters/SJ.png',
                'spades_Q': '2d/assets/ocean/monsters/SQ.png',
                'spades_K': '2d/assets/ocean/monsters/SK.png',
                'spades_A': '2d/assets/ocean/monsters/SA.png'
            },

            weapons: {
                'diamonds_2': '2d/assets/ocean/weapons/2.png',
                'diamonds_3': '2d/assets/ocean/weapons/3.png',
                'diamonds_4': '2d/assets/ocean/weapons/4.png',
                'diamonds_5': '2d/assets/ocean/weapons/5.png',
                'diamonds_6': '2d/assets/ocean/weapons/6.png',
                'diamonds_7': '2d/assets/ocean/weapons/7.png',
                'diamonds_8': '2d/assets/ocean/weapons/8.png',
                'diamonds_9': '2d/assets/ocean/weapons/9.png',
                'diamonds_10': '2d/assets/ocean/weapons/10.png',
            },

            food: {
                'hearts_2': '2d/assets/ocean/food/2.png',
                'hearts_3': '2d/assets/ocean/food/3.png',
                'hearts_4': '2d/assets/ocean/food/4.png',
                'hearts_5': '2d/assets/ocean/food/5.png',
                'hearts_6': '2d/assets/ocean/food/6.png',
                'hearts_7': '2d/assets/ocean/food/7.png',
                'hearts_8': '2d/assets/ocean/food/8.png',
                'hearts_9': '2d/assets/ocean/food/9.png',
                'hearts_10': '2d/assets/ocean/food/10.png',
            },
        },

        colours: {
            rules: {
                bg: "#19191a",
                panelBg: "#0b4366",
                border: "#1f9bd1",
                text: "#d7f5ff",
                muted: "#041822",
                highlight: "#fa9500",
                portraitBg: "#29252F",
            },
            game: {
                useKeyLines: true,
                cardName: "#d7f5ff",
                cardNameKeyline: "#062033",
                playerText: "#013772",
                playerHpText: "#d7f5ff",
                bg: "#19191a",
                border: "#1f9bd1",
                text: "#d7f5ff",
                muted: "#187ea2",
                logText: "#fa9500",
                red: "#ffffff",
                black: "#000000",
                spades: "#000000",
                clubs: "#000000",
                diamonds: "#ffffff",
                hearts: "#ffffff",
                redKeyline: "#062033",
                blackKeyline: "#019ad1",
                spadesKeyline: "#019ad1",
                clubsKeyline: "#019ad1",
                diamondsKeyline: "#062033",
                heartsKeyline: "#062033",
                highlight: "#ffffff",
            },
        },

        endGame: {

                win: {
                    title: 'Dive Complete!',
                    body: 'You reached the depths and discovered everything!'
                },

                lose: {
                    title: 'Time\'s up!',
                    body: 'Oxygen reserves too low, let\'s head back to the surface, and dive again soon!'
                },

                draw: {
                    title: 'A Close one!',
                    body: 'You completed the dive, but barely made it back. You must prioritise your safety next time!'
                }

            },

        text: {
            gameTitle: 'Ocean Deck',
            location: 'The Ocean',
            monster: 'Sea Creature',
            weapon: 'Gadgets',
            potion: 'Parts',
            hpLabel: 'O²',
            equip: 'deploys',
            discard: 'stows',
            fight: 'explores',
            fist: 'freedives down to the',
            heal: 'installs',
            flee: 'Ascends',
            enter: 'Descends with',
        },

        actions: {
            monster: { primary: 'Explore', secondary: 'Freedive' },
            weapon: { primary: 'Select', secondary: 'Stow' },
            consumable: { primary: 'Install', secondary: 'Stow' },
        },

        cards: {
            monsters: {
                clubs: {
                    2: 'Shoal of fish', 3: 'Seagrass Meadow', 4: 'Kelp Forest', 5: 'Manta Ray',
                    6: 'Blue Whale', 7: 'Tiger Shark', 8: 'Sea Fan Garden', 9: 'Plane Wreck',
                    10: 'Whale Fall', J: 'Ghost Crabs', Q: 'Hydrothermal Vent', K: 'Bioluminescent Plume', A: 'Giant Isopods'
                },
                spades: {
                    2: 'Giant Turtle', 3: 'Coral Reef', 4: 'Dolphin Pod', 5: 'Sunken Boat',
                    6: 'Sea Cave', 7: 'Deep Shelf', 8: 'Sunfish', 9: 'Jellyfish Bloom',
                    10: 'Vampire Squid', J: 'Seamount', Q: 'Deep Trench', K: 'Sponge Garden', A: 'Abyssal Plain'
                }
            },
            weapons: {
                diamonds: {
                    2: { name: 'Dive Light', animation: 'discover' },
                    3: { name: 'Sample Kit', animation: 'discover' },
                    4: { name: 'Underwater Camera', animation: 'discover' },
                    5: { name: 'Sonar Scanner', animation: 'discover' },
                    6: { name: 'Water Sampler', animation: 'discover' },
                    7: { name: 'Long-range Imaging', animation: 'discover' },
                    8: { name: 'Deep-sea Telescope', animation: 'discover' },
                    9: { name: 'R.O.V.', animation: 'discover' },
                    10: { name: 'Submarine', animation: 'discover' }
                }
            },
            potions: {
                hearts: {
                    2: { name: 'CO₂ Scrubber', animation: 'use' },
                    3: { name: 'Electrolyzer', animation: 'use' },
                    4: { name: 'Oxygen Storage', animation: 'use' },
                    5: { name: 'Oxygen Generator', animation: 'use' },
                    6: { name: 'Pressure Regulator', animation: 'use' },
                    7: { name: 'Air Purifier', animation: 'use' },
                    8: { name: 'Oxygen Compressor', animation: 'use' },
                    9: { name: 'Emergency Oxygen', animation: 'use' },
                    10: { name: 'Life Support Unit', animation: 'use' }
                }
            }
        }
    },
    Match: {
        
        name: 'Match of the Deck',
        description: 'A lovely day for some deep sea exploration!',

        artwork: {
            logo: '2d/assets/match/logo.png',
            card: '2d/assets/match/card.png',
            back: '2d/assets/match/back.png',
            background: '2d/assets/match/background.png',
            portraits: '2d/assets/match/portraits/',
            portraitCount: 16,
            
            monsters: {
                'clubs_2': '2d/assets/match/monsters/C2.png',
                'clubs_3': '2d/assets/match/monsters/C3.png',
                'clubs_4': '2d/assets/match/monsters/C4.png',
                'clubs_5': '2d/assets/match/monsters/C5.png',
                'clubs_6': '2d/assets/match/monsters/C6.png',
                'clubs_7': '2d/assets/match/monsters/C7.png',
                'clubs_8': '2d/assets/match/monsters/C8.png',
                'clubs_9': '2d/assets/match/monsters/C9.png',
                'clubs_10': '2d/assets/match/monsters/C10.png',
                'clubs_J': '2d/assets/match/monsters/CJ.png',
                'clubs_Q': '2d/assets/match/monsters/CQ.png',
                'clubs_K': '2d/assets/match/monsters/CK.png',
                'clubs_A': '2d/assets/match/monsters/CA.png',

                'spades_2': '2d/assets/match/monsters/S2.png',
                'spades_3': '2d/assets/match/monsters/S3.png',
                'spades_4': '2d/assets/match/monsters/S4.png',
                'spades_5': '2d/assets/match/monsters/S5.png',
                'spades_6': '2d/assets/match/monsters/S6.png',
                'spades_7': '2d/assets/match/monsters/S7.png',
                'spades_8': '2d/assets/match/monsters/S8.png',
                'spades_9': '2d/assets/match/monsters/S9.png',
                'spades_10': '2d/assets/match/monsters/S10.png',
                'spades_J': '2d/assets/match/monsters/SJ.png',
                'spades_Q': '2d/assets/match/monsters/SQ.png',
                'spades_K': '2d/assets/match/monsters/SK.png',
                'spades_A': '2d/assets/match/monsters/SA.png'
            },

            weapons: {
                'diamonds_2': '2d/assets/match/weapons/2.png',
                'diamonds_3': '2d/assets/match/weapons/3.png',
                'diamonds_4': '2d/assets/match/weapons/4.png',
                'diamonds_5': '2d/assets/match/weapons/5.png',
                'diamonds_6': '2d/assets/match/weapons/6.png',
                'diamonds_7': '2d/assets/match/weapons/7.png',
                'diamonds_8': '2d/assets/match/weapons/8.png',
                'diamonds_9': '2d/assets/match/weapons/9.png',
                'diamonds_10': '2d/assets/match/weapons/10.png',
            },

            food: {
                'hearts_2': '2d/assets/match/food/2.png',
                'hearts_3': '2d/assets/match/food/3.png',
                'hearts_4': '2d/assets/match/food/4.png',
                'hearts_5': '2d/assets/match/food/5.png',
                'hearts_6': '2d/assets/match/food/6.png',
                'hearts_7': '2d/assets/match/food/7.png',
                'hearts_8': '2d/assets/match/food/8.png',
                'hearts_9': '2d/assets/match/food/9.png',
                'hearts_10': '2d/assets/match/food/10.png',
            },
        },

        colours: {
            rules: {
                bg: "#19191a",
                panelBg: "#0b4366",
                border: "#1f9bd1",
                text: "#d7f5ff",
                muted: "#041822",
                highlight: "#fa9500",
                portraitBg: "#E8E8E8",
            },
            game: {
                useKeyLines: true,
                cardName: "#d7f5ff",
                cardNameKeyline: "#062033",
                playerText: "#013772",
                playerHpText: "#d7f5ff",
                bg: "#19191a",
                border: "#1f9bd1",
                text: "#d7f5ff",
                muted: "#187ea2",
                logText: "#fa9500",
                red: "#ffffff",
                black: "#000000",
                spades: "#000000",
                clubs: "#000000",
                diamonds: "#ffffff",
                hearts: "#ffffff",
                redKeyline: "#062033",
                blackKeyline: "#019ad1",
                spadesKeyline: "#019ad1",
                clubsKeyline: "#019ad1",
                diamondsKeyline: "#062033",
                heartsKeyline: "#062033",
                highlight: "#ffffff",
            },
        },

        endGame: {

                win: {
                    title: 'Dive Complete!',
                    body: 'You reached the depths and discovered everything!'
                },

                lose: {
                    title: 'Time\'s up!',
                    body: 'Oxygen reserves too low, let\'s head back to the surface, and dive again soon!'
                },

                draw: {
                    title: 'A Close one!',
                    body: 'You completed the dive, but barely made it back. You must prioritise your safety next time!'
                }

            },

        text: {
            gameTitle: 'Ocean Deck',
            location: 'The Ocean',
            monster: 'Sea Creature',
            weapon: 'Gadgets',
            potion: 'Parts',
            hpLabel: 'O²',
            equip: 'deploys',
            discard: 'stows',
            fight: 'explores',
            fist: 'freedives down to the',
            heal: 'installs',
            flee: 'Ascends',
            enter: 'Descends with',
        },

        actions: {
            monster: { primary: 'Explore', secondary: 'Freedive' },
            weapon: { primary: 'Select', secondary: 'Stow' },
            consumable: { primary: 'Install', secondary: 'Stow' },
        },

        cards: {
            monsters: {
                clubs: {
                    2: 'Park Footballer',
                    3: 'Sunday League Player',
                    4: 'Amateur Footballer',
                    5: 'Local League Star',
                    6: 'Semi-Professional',
                    7: 'Non-League Legend',
                    8: 'Professional Footballer',
                    9: 'Top Flight Regular',
                    10: 'Premier League Star',
                    J: 'International Regular',
                    Q: 'World-Class Footballer',
                    K: 'Ballon d\'Or Winner',
                    A: 'World Cup Winning Goalkeeper'
                },
                spades: {
                    2: 'Park Footballer',
                    3: 'Sunday League Player',
                    4: 'Amateur Footballer',
                    5: 'Local League Star',
                    6: 'Semi-Professional',
                    7: 'Non-League Legend',
                    8: 'Professional Footballer',
                    9: 'Top Flight Regular',
                    10: 'Premier League Star',
                    J: 'International Regular',
                    Q: 'World-Class Footballer',
                    K: 'Ballon d\'Or Winner',
                    A: 'World Cup Winning Goalkeeper'
                }
            },
            weapons: {
                diamonds: {
                    2: { name: 'Body Feint', animation: 'skill' },
                    3: { name: 'Step-Over', animation: 'skill' },
                    4: { name: 'Double Step-Over', animation: 'skill' },
                    5: { name: 'Cruyff Turn', animation: 'skill' },
                    6: { name: 'Nutmeg', animation: 'skill' },
                    7: { name: 'Roulette', animation: 'skill' },
                    8: { name: 'Elastico', animation: 'skill' },
                    9: { name: 'Rainbow Flick', animation: 'skill' },
                    10: { name: 'Rabona Feint', animation: 'skill' }
                }
            },
            potions: {
                hearts: {
                    2: { name: 'Water Break', animation: 'boost' },
                    3: { name: 'Orange Slices', animation: 'boost' },
                    4: { name: 'Stretches', animation: 'boost' },
                    5: { name: 'Energy Bar', animation: 'boost' },
                    6: { name: 'Sports Drink', animation: 'boost' },
                    7: { name: 'Teammate\'s Encouragement', animation: 'boost' },
                    8: { name: 'Captain\'s Rallying Cry', animation: 'boost' },
                    9: { name: 'Manager\'s Half-Time Team Talk', animation: 'boost' },
                    10: { name: 'Roaring Stadium Crowd', animation: 'boost' }
                }
            }
        }
    },
    battle: {
        
        name: 'Deck Battle',
        description: 'A lovely day for some deep sea exploration!',

        artwork: {
            logo: '2d/assets/battle/logo.png',
            card: '2d/assets/battle/card.png',
            back: '2d/assets/battle/back.png',
            background: '2d/assets/battle/background.png',
            portraits: '2d/assets/battle/portraits/',
            portraitCount: 16,
            
            monsters: {
                'clubs_2': '2d/assets/battle/monsters/C2.png',
                'clubs_3': '2d/assets/battle/monsters/C3.png',
                'clubs_4': '2d/assets/battle/monsters/C4.png',
                'clubs_5': '2d/assets/battle/monsters/C5.png',
                'clubs_6': '2d/assets/battle/monsters/C6.png',
                'clubs_7': '2d/assets/battle/monsters/C7.png',
                'clubs_8': '2d/assets/battle/monsters/C8.png',
                'clubs_9': '2d/assets/battle/monsters/C9.png',
                'clubs_10': '2d/assets/battle/monsters/C10.png',
                'clubs_J': '2d/assets/battle/monsters/CJ.png',
                'clubs_Q': '2d/assets/battle/monsters/CQ.png',
                'clubs_K': '2d/assets/battle/monsters/CK.png',
                'clubs_A': '2d/assets/battle/monsters/CA.png',

                'spades_2': '2d/assets/battle/monsters/S2.png',
                'spades_3': '2d/assets/battle/monsters/S3.png',
                'spades_4': '2d/assets/battle/monsters/S4.png',
                'spades_5': '2d/assets/battle/monsters/S5.png',
                'spades_6': '2d/assets/battle/monsters/S6.png',
                'spades_7': '2d/assets/battle/monsters/S7.png',
                'spades_8': '2d/assets/battle/monsters/S8.png',
                'spades_9': '2d/assets/battle/monsters/S9.png',
                'spades_10': '2d/assets/battle/monsters/S10.png',
                'spades_J': '2d/assets/battle/monsters/SJ.png',
                'spades_Q': '2d/assets/battle/monsters/SQ.png',
                'spades_K': '2d/assets/battle/monsters/SK.png',
                'spades_A': '2d/assets/battle/monsters/SA.png'
            },

            weapons: {
                'diamonds_2': '2d/assets/battle/weapons/2.png',
                'diamonds_3': '2d/assets/battle/weapons/3.png',
                'diamonds_4': '2d/assets/battle/weapons/4.png',
                'diamonds_5': '2d/assets/battle/weapons/5.png',
                'diamonds_6': '2d/assets/battle/weapons/6.png',
                'diamonds_7': '2d/assets/battle/weapons/7.png',
                'diamonds_8': '2d/assets/battle/weapons/8.png',
                'diamonds_9': '2d/assets/battle/weapons/9.png',
                'diamonds_10': '2d/assets/battle/weapons/10.png',
            },

            food: {
                'hearts_2': '2d/assets/battle/food/2.png',
                'hearts_3': '2d/assets/battle/food/3.png',
                'hearts_4': '2d/assets/battle/food/4.png',
                'hearts_5': '2d/assets/battle/food/5.png',
                'hearts_6': '2d/assets/battle/food/6.png',
                'hearts_7': '2d/assets/battle/food/7.png',
                'hearts_8': '2d/assets/battle/food/8.png',
                'hearts_9': '2d/assets/battle/food/9.png',
                'hearts_10': '2d/assets/battle/food/10.png',
            },
        },

        colours: {
            rules: {
                bg: "#19191a",
                panelBg: "#0b4366",
                border: "#1f9bd1",
                text: "#d7f5ff",
                muted: "#041822",
                highlight: "#fa9500",
                portraitBg: "#49A0DB",
            },
            game: {
                useKeyLines: true,
                cardName: "#d7f5ff",
                cardNameKeyline: "#062033",
                playerText: "#013772",
                playerHpText: "#000000",
                bg: "#19191a",
                border: "#1f9bd1",
                text: "#d7f5ff",
                muted: "#187ea2",
                logText: "#fa9500",
                red: "#06509F",
                black: "#000000",
                diamonds: '#034c94',
                hearts: '#8934c2',
                spades: '#aa0000',
                clubs: '#42ad00',
                redKeyline: "#062033",
                blackKeyline: "#019ad1",
                spadesKeyline: "#420022",
                clubsKeyline: "#004200",
                diamondsKeyline: "#f3a835",
                heartsKeyline: "#f3a835",
                highlight: "#f88802",
            },
        },

        endGame: {

                win: {
                    title: 'Victory!',
                    body: 'Victory!'
                },

                lose: {
                    title: 'Death!',
                    body: 'Death!'
                },

                draw: {
                    title: 'A sword day!',
                    body: 'A red day!'
                }

            },

        text: {
            gameTitle: 'Deck Battle',
            location: 'The Battle',
            monster: 'Attackers',
            weapon: 'Gadgets',
            potion: 'Parts',
            hpLabel: 'Troops',
            equip: 'deploys',
            discard: 'dismisses',
            fight: 'charges',
            fist: 'defends against',
            heal: 'reinforces',
            flee: 'Ascends',
            enter: 'Descends with',
        },

        actions: {
            monster: { primary: 'Charge!', secondary: 'Defend!' },
            weapon: { primary: 'Lead', secondary: 'Resign' },
            consumable: { primary: 'Join', secondary: 'Dismiss' },
        },

        cards: {
            monsters: {
                clubs: {
                    2: 'Goblin Mob', 3: 'Goblin Shootas', 4: 'Spider Frenz', 5: 'Gob-hoppers',
                    6: 'Orc Warband', 7: 'Orc Chukkas', 8: 'Boar Boys', 9: 'Shamanic Tribe',
                    10: 'Thrurg Boss', J: 'Thrurg Rocklobba', Q: '\'Uge Vargz', K: 'Thrurg Zerkerz', A: 'Giant'
                },
                spades: {
                    2: 'Drow Scout', 3: 'Black Guard', 4: 'Repeater Crossbows', 5: 'Drow Assassins',
                    6: 'Beastman Warriors', 7: 'Chaos Hounds', 8: 'Beastman Chariot', 9: 'Minotaurs',
                    10: 'Chaos Warriors', J: 'Chaos Knights', Q: 'Dragon Ogres', K: 'Chaos Lord', A: 'Demon'
                }
            },
            weapons: {
                diamonds: {
                    2: { name: 'Herald', animation: 'melee' },
                    3: { name: 'Standard Bearer', animation: 'melee' },
                    4: { name: 'Captain', animation: 'melee' },
                    5: { name: 'Hero', animation: 'melee' },
                    6: { name: 'Wizard', animation: 'melee' },
                    7: { name: 'General', animation: 'melee' },
                    8: { name: 'Battlemage', animation: 'melee' },
                    9: { name: 'Lord', animation: 'melee' },
                    10: { name: 'Dragon Rider', animation: 'melee' },
                }
            },
            potions: {
                hearts: {
                    2: { name: 'Halfling Militia', animation: 'use' },
                    3: { name: 'Spearmen', animation: 'use' },
                    4: { name: 'Elven Archers', animation: 'use' },
                    5: { name: 'Men-at-Arms', animation: 'use' },
                    6: { name: 'Cavalry', animation: 'use' },
                    7: { name: 'Dwarf Veterans', animation: 'use' },
                    8: { name: 'Royal Guard', animation: 'use' },
                    9: { name: 'Elite Knights', animation: 'use' },
                    10: { name: 'Heroes of the Realm', animation: 'use' }
                }
            }
        }
    },
};

// Plain is intentionally omitted from the public theme selector.
// Reuse the base gameplay/text configuration, but no Deck Dungeon card artwork.
THEMES.plain = JSON.parse(JSON.stringify(THEMES.dungeon));
THEMES.plain.name = 'Plain';
THEMES.plain.description = 'A classic playing-card table.';
THEMES.plain.artwork.logo = '';
THEMES.plain.artwork.portraits = '';
THEMES.plain.artwork.portraitCount = 0;
THEMES.plain.artwork.card = '2d/assets/plain/card.png';
THEMES.plain.artwork.back = '2d/assets/plain/back.png';
THEMES.plain.artwork.background = '2d/assets/plain/background.png';
THEMES.plain.artwork.monsters = {
                'clubs_2': '2d/assets/plain/monsters/C2.png',
                'clubs_3': '2d/assets/plain/monsters/C3.png',
                'clubs_4': '2d/assets/plain/monsters/C4.png',
                'clubs_5': '2d/assets/plain/monsters/C5.png',
                'clubs_6': '2d/assets/plain/monsters/C6.png',
                'clubs_7': '2d/assets/plain/monsters/C7.png',
                'clubs_8': '2d/assets/plain/monsters/C8.png',
                'clubs_9': '2d/assets/plain/monsters/C9.png',
                'clubs_10': '2d/assets/plain/monsters/C10.png',
                'clubs_J': '2d/assets/plain/monsters/CJ.png',
                'clubs_Q': '2d/assets/plain/monsters/CQ.png',
                'clubs_K': '2d/assets/plain/monsters/CK.png',
                'clubs_A': '2d/assets/plain/monsters/CA.png',

                'spades_2': '2d/assets/plain/monsters/S2.png',
                'spades_3': '2d/assets/plain/monsters/S3.png',
                'spades_4': '2d/assets/plain/monsters/S4.png',
                'spades_5': '2d/assets/plain/monsters/S5.png',
                'spades_6': '2d/assets/plain/monsters/S6.png',
                'spades_7': '2d/assets/plain/monsters/S7.png',
                'spades_8': '2d/assets/plain/monsters/S8.png',
                'spades_9': '2d/assets/plain/monsters/S9.png',
                'spades_10': '2d/assets/plain/monsters/S10.png',
                'spades_J': '2d/assets/plain/monsters/SJ.png',
                'spades_Q': '2d/assets/plain/monsters/SQ.png',
                'spades_K': '2d/assets/plain/monsters/SK.png',
                'spades_A': '2d/assets/plain/monsters/SA.png'
            },

            THEMES.plain.artwork.weapons = {
                'diamonds_2': '2d/assets/plain/weapons/2.png',
                'diamonds_3': '2d/assets/plain/weapons/3.png',
                'diamonds_4': '2d/assets/plain/weapons/4.png',
                'diamonds_5': '2d/assets/plain/weapons/5.png',
                'diamonds_6': '2d/assets/plain/weapons/6.png',
                'diamonds_7': '2d/assets/plain/weapons/7.png',
                'diamonds_8': '2d/assets/plain/weapons/8.png',
                'diamonds_9': '2d/assets/plain/weapons/9.png',
                'diamonds_10': '2d/assets/plain/weapons/10.png',
            },

            THEMES.plain.artwork.food = {
                'hearts_2': '2d/assets/plain/food/2.png',
                'hearts_3': '2d/assets/plain/food/3.png',
                'hearts_4': '2d/assets/plain/food/4.png',
                'hearts_5': '2d/assets/plain/food/5.png',
                'hearts_6': '2d/assets/plain/food/6.png',
                'hearts_7': '2d/assets/plain/food/7.png',
                'hearts_8': '2d/assets/plain/food/8.png',
                'hearts_9': '2d/assets/plain/food/9.png',
                'hearts_10': '2d/assets/plain/food/10.png',
            },
THEMES.plain.colours.rules = {
    bg: '#064d2b',
    panelBg: '#073d24',
    border: '#286b45',
    text: '#f0f0e8',
    muted: '#022d19',
    highlight: '#0a6337',
    portraitBg: '#0b5b32',
};
THEMES.plain.colours.game = {
    useKeyLines: false,
    cardName: '',
    cardNameKeyline: '',
    playerText: '#000000',
    playerHpText: '#000000',
    bg: '#064d2b',
    border: '#286b45',
    text: '#000000',
    muted: '#0a6337',
    logText: '#f0f0e8',
    red: '#d40000',
    black: '#000000',
    spades: '#000000',
    clubs: '#000000',
    diamonds: '#d40000',
    hearts: '#d40000',
    redKeyline: '#ffffff',
    blackKeyline: '#ffffff',
    spadesKeyline: '#ffffff',
    clubsKeyline: '#ffffff',
    diamondsKeyline: '#ffffff',
    heartsKeyline: '#ffffff',
    highlight: '#ffffff',
};
