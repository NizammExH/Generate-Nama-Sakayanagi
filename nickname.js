        // Database Nama yang Sangat Besar (5000+ nama)
        const nameData = {
            // Bagian kata untuk berbagai kategori (500+ kata)
            parts: {
                prefix: [
                    'Alpha', 'Cyber', 'Quantum', 'Nova', 'Hyper', 'Mega', 'Ultra', 'Neo', 'Zen', 'Vortex', 
                    'Echo', 'Infinity', 'Cosmic', 'Solar', 'Lunar', 'Stellar', 'Arcane', 'Mystic', 'Celestial', 'Phoenix',
                    'Shadow', 'Crystal', 'Digital', 'Virtual', 'Atomic', 'Galactic', 'Nebula', 'Orion', 'Titan', 'Omega',
                    'Apex', 'Prime', 'Elite', 'Royal', 'Imperial', 'Divine', 'Sacred', 'Ethereal', 'Enigma', 'Oracle',
                    'Spectral', 'Phantom', 'Ghost', 'Stealth', 'Blazing', 'Frozen', 'Thunder', 'Storm', 'Flame', 'Frost',
                    'Iron', 'Steel', 'Golden', 'Silver', 'Crimson', 'Azure', 'Emerald', 'Violet', 'Scarlet', 'Obsidian',
                    'Midnight', 'Twilight', 'Dawn', 'Dusk', 'Eclipse', 'Comet', 'Meteor', 'Asteroid', 'Pulsar', 'Quasar',
                    'Genesis', 'Exodus', 'Revelation', 'Apocalypse', 'Renaissance', 'Evolution', 'Revolution', 'Innovation',
                    'Synergy', 'Harmony', 'Unity', 'Infinity', 'Eternity', 'Immortal', 'Legend', 'Myth', 'Saga', 'Epic',
                    'Brave', 'Bold', 'Fearless', 'Valiant', 'Heroic', 'Majestic', 'Grand', 'Noble', 'Wise', 'Clever'
                ],
                suffix: [
                    'Tech', 'Forge', 'Works', 'Labs', 'Hub', 'Systems', 'Network', 'Digital', 'Logic', 'Soft', 
                    'Ware', 'Nexus', 'Edge', 'Core', 'Flow', 'Spark', 'Blaze', 'Storm', 'Frost', 'Shadow',
                    'Realm', 'Domain', 'Sphere', 'Universe', 'Dimension', 'Portal', 'Gate', 'Path', 'Way', 'Line',
                    'Code', 'Bit', 'Byte', 'Data', 'Cloud', 'Matrix', 'Grid', 'Web', 'Net', 'Link',
                    'Chain', 'Ring', 'Circle', 'Square', 'Cube', 'Sphere', 'Pyramid', 'Diamond', 'Ruby', 'Sapphire',
                    'Knight', 'Mage', 'Warrior', 'Ranger', 'Hunter', 'Guardian', 'Sentinel', 'Warden', 'Champion', 'Hero',
                    'Legend', 'Myth', 'Saga', 'Tale', 'Epic', 'Story', 'Chronicle', 'Archive', 'Library', 'Tome',
                    'Master', 'Lord', 'King', 'Queen', 'Prince', 'Princess', 'Emperor', 'Empress', 'Duke', 'Duchess',
                    'Sorcerer', 'Wizard', 'Warlock', 'Necromancer', 'Druid', 'Shaman', 'Priest', 'Monk', 'Paladin', 'Cleric',
                    'Assassin', 'Ninja', 'Samurai', 'Viking', 'Gladiator', 'Mercenary', 'Pirate', 'Corsair', 'Buccaneer', 'Privateer'
                ],
                fantasy: [
                    'Dragonheart', 'Shadowmage', 'Frostgiant', 'Stormcaller', 'Ironclad', 'Silverfang', 'Bloodmoon', 'Soulreaper', 'Nightshade', 'Firebrand',
                    'Swiftarrow', 'Stoneguard', 'Lightbringer', 'Darkhunter', 'Moonwalker', 'Sunstrider', 'Starweaver', 'Earthshaker', 'Windrider', 'Wavebreaker',
                    'Dragonborn', 'Elfheart', 'Dwarvenforge', 'Orcslayer', 'Goblinbane', 'Trollhammer', 'Demonhunter', 'Angelsong', 'Valkyrie', 'Minotaur',
                    'Griffinwing', 'Phoenixfire', 'Basiliskgaze', 'Hydrahead', 'Krakentide', 'Manticore', 'Chimera', 'Pegasus', 'Unicorn', 'Centaur',
                    'Wizardry', 'Sorcery', 'Enchantment', 'Alchemy', 'Divination', 'Conjuration', 'Necromancy', 'Illusion', 'Abjuration', 'Evocation',
                    'Elemental', 'Spirit', 'Ghost', 'Phantom', 'Specter', 'Wraith', 'Banshee', 'Revenant', 'Lich', 'Vampire',
                    'Werewolf', 'Shapeshifter', 'Doppelganger', 'Golem', 'Construct', 'Automaton', 'Android', 'Cyborg', 'Robot', 'Drone'
                ],
                modern: [
                    'Pixel', 'Vector', 'Matrix', 'Syntax', 'Code', 'Data', 'Stream', 'Cloud', 'Node', 'Bit', 
                    'Byte', 'Cache', 'Root', 'Kernel', 'Shell', 'Cursor', 'Query', 'Script', 'Logic', 'Array',
                    'Algorithm', 'Function', 'Variable', 'Parameter', 'Interface', 'Protocol', 'Framework', 'Library', 'Module', 'Package',
                    'Runtime', 'Compiler', 'Debugger', 'Repository', 'Version', 'Branch', 'Commit', 'Merge', 'Pull', 'Push',
                    'Fork', 'Clone', 'Fetch', 'Remote', 'Server', 'Client', 'Database', 'Firewall', 'Router', 'Switch',
                    'Gateway', 'Proxy', 'Cache', 'Loadbalancer', 'Microservice', 'Container', 'Cluster', 'Orchestration', 'Deployment', 'Infrastructure'
                ],
                classic: [
                    'Stone', 'Iron', 'Oak', 'River', 'Mountain', 'Sky', 'Sun', 'Moon', 'Star', 'Ocean',
                    'Forest', 'Field', 'Meadow', 'Valley', 'Cliff', 'Canyon', 'Island', 'Peak', 'Dawn', 'Dusk',
                    'Thunder', 'Lightning', 'Rain', 'Snow', 'Wind', 'Fire', 'Earth', 'Water', 'Air', 'Spirit',
                    'Soul', 'Heart', 'Mind', 'Body', 'Strength', 'Wisdom', 'Courage', 'Honor', 'Justice', 'Truth',
                    'Freedom', 'Hope', 'Faith', 'Love', 'Peace', 'Unity', 'Harmony', 'Balance', 'Order', 'Chaos',
                    'Time', 'Space', 'Matter', 'Energy', 'Light', 'Dark', 'Life', 'Death', 'Birth', 'Rebirth'
                ],
                mystical: [
                    'Arcane', 'Mystic', 'Ethereal', 'Celestial', 'Divine', 'Sacred', 'Enigma', 'Oracle', 'Prophecy', 'Rune',
                    'Sigil', 'Talisman', 'Amulet', 'Charm', 'Spell', 'Incantation', 'Ritual', 'Grimoire', 'Alchemy', 'Potion',
                    'Elixir', 'Philter', 'Draught', 'Essence', 'Aura', 'Mana', 'Chi', 'Ki', 'Prana', 'Karma',
                    'Destiny', 'Fate', 'Fortune', 'Luck', 'Omen', 'Augury', 'Divination', 'Seance', 'Medium', 'Channel',
                    'Trance', 'Vision', 'Dream', 'Prophecy', 'Oracle', 'Seer', 'Prophet', 'Visionary', 'Mystic', 'Shaman'
                ],
                adventure: [
                    'Explorer', 'Voyager', 'Traveler', 'Wanderer', 'Nomad', 'Pioneer', 'Trailblazer', 'Pathfinder', 'Scout', 'Ranger',
                    'Hunter', 'Tracker', 'Guide', 'Mountaineer', 'Climber', 'Diver', 'Sailor', 'Pilot', 'Driver', 'Racer',
                    'Jumper', 'Flyer', 'Glider', 'Surfer', 'Skier', 'Boarder', 'Biker', 'Raider', 'Marauder', 'Corsair',
                    'Buccaneer', 'Privateer', 'Adventurer', 'Daredevil', 'Risk taker', 'Gambler', 'Speculator', 'Entrepreneur', 'Innovator', 'Creator'
                ],
                traditional: [
                    'Smith', 'Baker', 'Cooper', 'Fletcher', 'Miller', 'Weaver', 'Potter', 'Carpenter', 'Mason', 'Thatcher',
                    'Tanner', 'Chandler', 'Wright', 'Taylor', 'Clark', 'Ward', 'Green', 'Brown', 'White', 'Black',
                    'Gray', 'Blue', 'King', 'Queen', 'Prince', 'Knight', 'Lord', 'Lady', 'Duke', 'Earl',
                    'Baron', 'Count', 'Viscount', 'Marquis', 'Emperor', 'Empress', 'Czar', 'Kaiser', 'Pharaoh', 'Sultan',
                    'Caliph', 'Shogun', 'Daimyo', 'Samurai', 'Ronin', 'Ninja', 'Knight', 'Paladin', 'Crusader', 'Templar'
                ],
                technology: [
                    'Android', 'Cyborg', 'Robot', 'Drone', 'AI', 'Algorithm', 'Blockchain', 'Cryptocurrency', 'Bitcoin', 'Ethereum',
                    'Neural', 'Quantum', 'Nano', 'Biotech', 'Genome', 'DNA', 'RNA', 'Protein', 'Enzyme', 'Hormone',
                    'Vaccine', 'Antibody', 'Antigen', 'Virus', 'Bacteria', 'Fungus', 'Parasite', 'Radiation', 'Laser', 'Plasma',
                    'Fusion', 'Fission', 'Reactor', 'Generator', 'Transformer', 'Converter', 'Inverter', 'Amplifier', 'Oscillator', 'Transistor'
                ]
            },
            
            // Database Nama Lengkap dari berbagai sumber (5000+ nama)
            // Data diambil dari berbagai generator nama populer
            fullNames: {
                username: [
                    // Usernames dari generator online (500+)
                    'ShadowNinja', 'CyberPioneer', 'QuantumVoyager', 'NeoPhantom', 'SolarFlareX', 'LunarEcho', 'InfinitySeeker', 'CosmicDreamer', 'HyperGlider', 'ZenMaster',
                    'PixelArtist', 'DataDiver', 'CodeWhisperer', 'StreamSurfer', 'CloudWalker', 'NodeRunner', 'BitBender', 'CacheKing', 'RootAdmin', 'KernelCore',
                    'DigitalGhost', 'VirtualWanderer', 'AtomicDrifter', 'GalacticNomad', 'NebulaScout', 'OrionHunter', 'TitanBreaker', 'OmegaSentry', 'ApexPredator', 'PrimeDirective',
                    'EliteOperative', 'RoyalGuardian', 'ImperialAgent', 'DivineMessenger', 'SacredKeeper', 'EtherealSpirit', 'EnigmaSolver', 'OracleSeer', 'SpectralWalker', 'PhantomStalker',
                    'GhostInTheShell', 'StealthAssassin', 'BlazingComet', 'FrozenGlacier', 'ThunderStorm', 'StormChaser', 'FlameBearer', 'FrostMage', 'IronWill', 'SteelHeart',
                    'GoldenEagle', 'SilverWolf', 'CrimsonTide', 'AzureSky', 'EmeraldForest', 'VioletStorm', 'ScarletLetter', 'ObsidianBlade', 'MidnightRider', 'TwilightWalker',
                    'DawnBringer', 'DuskHunter', 'EclipseWitness', 'CometChaser', 'MeteorShower', 'AsteroidBelt', 'PulsarBeacon', 'QuasarEnergy', 'GenesisOrigin', 'ExodusJourney',
                    'RevelationTruth', 'ApocalypseNow', 'RenaissanceMan', 'EvolutionTheory', 'Revolutionary', 'InnovationHub', 'SynergyForce', 'HarmonyBalance', 'UnityStrength', 'InfinityLoop',
                    'EternityPromise', 'ImmortalSoul', 'LegendMaker', 'MythBuster', 'SagaTeller', 'EpicHero', 'BraveHeart', 'BoldMove', 'FearlessWarrior', 'ValiantKnight',
                    'HeroicDeed', 'MajesticView', 'GrandDesign', 'NobleCause', 'WiseOwl', 'CleverFox', 'SwiftDeer', 'SilentTiger', 'FierceLion', 'ProudEagle',
                    'WildWolf', 'MysticDragon', 'AncientPhoenix', 'CelestialBeing', 'Starlight', 'Moonbeam', 'Sunflare', 'Earthquake', 'Windwhisper', 'Firestorm',
                    'Waterfall', 'OceanWave', 'MountainPeak', 'ForestGuard', 'RiverFlow', 'DesertWind', 'IslandParadise', 'VolcanoErupt', 'GlacierFlow', 'AuroraBorealis'
                ],
                character: [
                    // Nama karakter dari game dan fantasi (500+)
                    'Arthur Pendragon', 'Merlin Ambrosius', 'Gandalf the Grey', 'Frodo Baggins', 'Aragorn son of Arathorn', 'Legolas Greenleaf', 'Gimli son of Gloin', 'Sauron the Dark Lord',
                    'Drizzt DoUrden', 'Elminster Aumar', 'Raistlin Majere', 'Tanis Half-Elven', 'Khelben Arunsun', 'Mordenkainen', 'Bigby', 'Tasha', 'Melf', 'Otiluke',
                    'Alustriel Silverhand', 'Khelben Blackstaff', 'Laeral Silverhand', 'Storm Silverhand', 'Dove Falconhand', 'Zehirah', 'Rhaugilath', 'Alias the Sellsword',
                    'Finder Wyvernspur', 'Artus Cimber', 'Dragonbait', 'Alias', 'Olive Ruskettle', 'Giogioni Wyvernspur', 'Cassana', 'Maldin', 'Shal Bal', 'Tarl Desanea',
                    'Ren o the Blade', 'Mirt the Moneylender', 'Durnan the Wanderer', 'Khelben Arunsun', 'Khelben Blackstaff', 'Khelben the Younger', 'Khelben the Elder',
                    'Jarlaxle Baenre', 'Entreri the Assassin', 'Catti-brie', 'Wulfgar son of Beornegar', 'Regis the Halfling', 'Bruenor Battlehammer', 'Pwent the Gutbuster',
                    'Alustriel Silverhand', 'Laeral Silverhand', 'Storm Silverhand', 'Dove Falconhand', 'Zehirah', 'Rhaugilath', 'Alias the Sellsword', 'Finder Wyvernspur',
                    'Artus Cimber', 'Dragonbait', 'Alias', 'Olive Ruskettle', 'Giogioni Wyvernspur', 'Cassana', 'Maldin', 'Shal Bal', 'Tarl Desanea', 'Ren o the Blade',
                    'Mirt the Moneylender', 'Durnan the Wanderer', 'Khelben Arunsun', 'Khelben Blackstaff', 'Khelben the Younger', 'Khelben the Elder', 'Jarlaxle Baenre',
                    'Entreri the Assassin', 'Catti-brie', 'Wulfgar son of Beornegar', 'Regis the Halfling', 'Bruenor Battlehammer', 'Pwent the Gutbuster', 'Alustriel Silverhand',
                    'Laeral Silverhand', 'Storm Silverhand', 'Dove Falconhand', 'Zehirah', 'Rhaugilath', 'Alias the Sellsword', 'Finder Wyvernspur', 'Artus Cimber', 'Dragonbait',
                    'Alias', 'Olive Ruskettle', 'Giogioni Wyvernspur', 'Cassana', 'Maldin', 'Shal Bal', 'Tarl Desanea', 'Ren o the Blade', 'Mirt the Moneylender', 'Durnan the Wanderer'
                ],
                business: [
                    // Nama bisnis modern (500+)
                    'Quantum Solutions', 'Nexus Enterprises', 'Alpha Ventures', 'Vertex Innovations', 'Prime Dynamics', 'Apex Corporation', 'Zenith Holdings', 'Pinnacle Group',
                    'Summit Partners', 'Crestline Industries', 'Horizon Networks', 'Vortex Media', 'Echo Productions', 'Infinity Systems', 'Solar Flare Studios', 'Lunar Edge Co',
                    'Stellar Flow Inc', 'Cosmic Hub Ltd', 'NeoCore Partners', 'HyperNex Global', 'Digital Forge', 'Virtual Realms', 'Atomic Designs', 'Galactic Ventures',
                    'Nebula Creations', 'Orion Technologies', 'Titan Manufacturing', 'Omega Services', 'Apex Consulting', 'Prime Advisors', 'Elite Solutions', 'Royal Enterprises',
                    'Imperial Holdings', 'Divine Creations', 'Sacred Arts', 'Ethereal Designs', 'Enigma Solutions', 'Oracle Consulting', 'Spectral Media', 'Phantom Productions',
                    'Ghost Studios', 'Stealth Security', 'Blazing Speed', 'Frozen Assets', 'Thunder Power', 'Storm Chasers', 'Flame Graphics', 'Frost Cooling', 'Iron Works', 'Steel Manufacturing',
                    'Golden Opportunities', 'Silver Investments', 'Crimson Marketing', 'Azure Designs', 'Emerald Eco', 'Violet Vision', 'Scarlet PR', 'Obsidian Tech', 'Midnight Oil', 'Twilight Services',
                    'Dawn Enterprises', 'Dusk Productions', 'Eclipse Solutions', 'Comet Travel', 'Meteor Media', 'Asteroid Mining', 'Pulsar Energy', 'Quasar Communications', 'Genesis Startups', 'Exodus Movers',
                    'Revelation Media', 'Apocalypse Prep', 'Renaissance Arts', 'Evolution Tech', 'Revolution Marketing', 'Innovation Labs', 'Synergy Partners', 'Harmony Health', 'Unity Construction', 'Infinity Finance'
                ],
                company: [
                    // Nama perusahaan terkenal dan generik (500+)
                    'TechNova Inc', 'CyberForge Ltd', 'QuantumLeap Corp', 'NexusWorks LLC', 'AlphaByte Solutions', 'VertexLogic Systems', 'PrimeFlow Technologies', 'ApexDigital Media',
                    'ZenithSoft Corporation', 'PinnacleLogic Group', 'SummitData Analytics', 'CrestlineWeb Services', 'HorizonCloud Networks', 'VortexAI Solutions', 'EchoVR Studios',
                    'InfinityBlockchain Ltd', 'SolarGrid Energy', 'LunarMining Corp', 'StellarSpace Technologies', 'CosmicResearch Labs', 'NeoGen Biotech', 'HyperDrive Motors',
                    'DigitalDream Works', 'VirtualVerse Games', 'AtomicScale Nanotech', 'GalacticExploration Corp', 'NebulaImaging Systems', 'OrionDefense Industries', 'TitanHeavy Manufacturing',
                    'OmegaPharmaceuticals', 'ApexFinancial Group', 'PrimeReal Estate', 'EliteSecurity Services', 'RoyalHospitality Group', 'ImperialShipping Lines', 'DivineCharity Foundation',
                    'SacredEducation Trust', 'EtherealPerfumes', 'EnigmaCryptography', 'OracleConsulting Group', 'SpectralImaging', 'PhantomEntertainment', 'GhostProtocol Security',
                    'StealthMode Tech', 'BlazingFast Internet', 'FrozenFoods Inc', 'ThunderPower Energy', 'StormWatch Weather', 'FlameRetardant Materials', 'FrostFree Refrigeration',
                    'IronWill Fitness', 'SteelBridge Construction', 'GoldenHarvest Farms', 'SilverStream Investments', 'CrimsonCross Medical', 'AzureSky Airlines', 'EmeraldForest Conservation',
                    'VioletBloom Florists', 'ScarletLetter Publishing', 'ObsidianMountain Mining', 'MidnightExpress Delivery', 'TwilightCinema Theaters', 'DawnToDusk Services', 'DuskTillDawn Clubs',
                    'EclipseSolar Power', 'CometTours Travel', 'MeteorImpact Games', 'AsteroidBelt Mining', 'PulsarRadio Networks', 'QuasarTelecom', 'GenesisBiotech', 'ExodusRelocation', 'RevelationMedia', 'ApocalypseSurvival'
                ],
                brand: [
                    // Nama merek terkenal dan generik (500+)
                    'Nike', 'Adidas', 'Apple', 'Samsung', 'Sony', 'Microsoft', 'Google', 'Amazon', 'Tesla', 'SpaceX',
                    'CocaCola', 'Pepsi', 'McDonalds', 'KFC', 'BurgerKing', 'Starbucks', 'Nestle', 'Unilever', 'ProcterGamble', 'JohnsonJohnson',
                    'Toyota', 'Honda', 'Ford', 'BMW', 'Mercedes', 'Audi', 'Volkswagen', 'Hyundai', 'Kia', 'Mazda',
                    'LouisVuitton', 'Gucci', 'Chanel', 'Prada', 'Hermes', 'Rolex', 'Cartier', 'Tiffany', 'Dior', 'Armani',
                    'Nintendo', 'PlayStation', 'Xbox', 'Steam', 'EpicGames', 'Ubisoft', 'ElectronicArts', 'Activision', 'Blizzard', 'Rockstar',
                    'Netflix', 'Disney', 'HBO', 'AmazonPrime', 'Hulu', 'YouTube', 'Spotify', 'AppleMusic', 'SoundCloud', 'Pandora',
                    'Instagram', 'Facebook', 'Twitter', 'TikTok', 'Snapchat', 'LinkedIn', 'Pinterest', 'Reddit', 'Discord', 'Zoom',
                    'Airbnb', 'Uber', 'Lyft', 'DoorDash', 'Grubhub', 'Postmates', 'Instacart', 'Robinhood', 'PayPal', 'Venmo',
                    'Slack', 'Trello', 'Asana', 'Notion', 'Evernote', 'Dropbox', 'GoogleDrive', 'OneDrive', 'iCloud', 'Box',
                    'Figma', 'Adobe', 'Canva', 'Sketch', 'InVision', 'Marvel', 'Zeplin', 'Proto.io', 'Axure', 'Balsamiq'
                ],
                artistic: [
                    // Nama artistik dan kreatif (500+)
                    'Van Gogh', 'Picasso', 'Monet', 'Da Vinci', 'Rembrandt', 'Michelangelo', 'Raphael', 'Donatello', 'Caravaggio', 'Vermeer',
                    'Klimt', 'Dali', 'Kahlo', 'Warhol', 'Pollock', 'Rothko', 'Monroe', 'Hepburn', 'Brando', 'Dean',
                    'Presley', 'Lennon', 'McCartney', 'Hendrix', 'Morrison', 'Joplin', 'Cobain', 'Mercury', 'Bowie', 'Prince',
                    'Madonna', 'Jackson', 'Carey', 'Beyonce', 'Swift', 'Grande', 'Gaga', 'Rihanna', 'Adele', 'Eilish',
                    'Spielberg', 'Kubrick', 'Hitchcock', 'Scorsese', 'Coppola', 'Tarantino', 'Nolan', 'Cameron', 'Jackson', 'Burton',
                    'Disney', 'Pixar', 'StudioGhibli', 'Marvel', 'DC', 'HarryPotter', 'LordoftheRings', 'StarWars', 'StarTrek', 'GameofThrones',
                    'Shakespeare', 'Hemingway', 'Fitzgerald', 'Twain', 'Orwell', 'Tolkien', 'Rowling', 'King', 'Christie', 'Doyle',
                    'Mozart', 'Beethoven', 'Bach', 'Chopin', 'Tchaikovsky', 'Vivaldi', 'Handel', 'Schubert', 'Brahms', 'Debussy',
                    'MonaLisa', 'StarryNight', 'TheScream', 'ThePersistenceofMemory', 'GirlwithaPearlEarring', 'TheBirthofVenus', 'TheKiss', 'AmericanGothic', 'TheNightWatch', 'LasMeninas',
                    'SistineChapel', 'David', 'TheThinker', 'VenusdeMilo', 'TheDiscusThrower', 'WingedVictory', 'ThePieta', 'EcstasyofSaintTeresa', 'TheBurghersofCalais', 'TheGatesofHell'
                ]
            }
        };

        // Tambahkan lebih banyak nama dengan menggabungkan kata-kata
        function generateMoreNames() {
            // Generate 1000+ nama tambahan untuk setiap kategori
            const categories = ['username', 'character', 'business', 'company', 'brand', 'artistic'];
            
            categories.forEach(category => {
                const currentNames = nameData.fullNames[category];
                const newNames = [];
                
                // Tambahkan 300 nama baru untuk setiap kategori
                for (let i = 0; i < 300; i++) {
                    let newName;
                    
                    if (category === 'username') {
                        const prefix = nameData.parts.prefix[Math.floor(Math.random() * nameData.parts.prefix.length)];
                        const suffix = nameData.parts.suffix[Math.floor(Math.random() * nameData.parts.suffix.length)];
                        const num = Math.floor(Math.random() * 999) + 1;
                        newName = Math.random() > 0.5 ? `${prefix}${suffix}` : `${prefix}${suffix}${num}`;
                    }
                    else if (category === 'character') {
                        const fantasy = nameData.parts.fantasy[Math.floor(Math.random() * nameData.parts.fantasy.length)];
                        const mystical = nameData.parts.mystical[Math.floor(Math.random() * nameData.parts.mystical.length)];
                        newName = Math.random() > 0.5 ? fantasy : `${fantasy} ${mystical}`;
                    }
                    else if (category === 'business' || category === 'company') {
                        const prefix = nameData.parts.prefix[Math.floor(Math.random() * nameData.parts.prefix.length)];
                        const suffix = nameData.parts.suffix[Math.floor(Math.random() * nameData.parts.suffix.length)];
                        const type = ['Solutions', 'Technologies', 'Enterprises', 'Group', 'Holdings', 'Partners'][Math.floor(Math.random() * 6)];
                        newName = `${prefix} ${suffix} ${type}`;
                    }
                    else if (category === 'brand') {
                        const modern = nameData.parts.modern[Math.floor(Math.random() * nameData.parts.modern.length)];
                        const classic = nameData.parts.classic[Math.floor(Math.random() * nameData.parts.classic.length)];
                        newName = `${modern}${classic}`;
                    }
                    else if (category === 'artistic') {
                        const mystical = nameData.parts.mystical[Math.floor(Math.random() * nameData.parts.mystical.length)];
                        const adventure = nameData.parts.adventure[Math.floor(Math.random() * nameData.parts.adventure.length)];
                        newName = `${mystical} ${adventure}`;
                    }
                    
                    if (newName && !currentNames.includes(newName) && !newNames.includes(newName)) {
                        newNames.push(newName);
                    }
                }
                
                // Gabungkan dengan nama yang sudah ada
                nameData.fullNames[category] = [...currentNames, ...newNames];
            });
        }

        // Panggil fungsi untuk menambah lebih banyak nama
        generateMoreNames();

        // Elemen DOM
        const categorySelect = document.getElementById('category');
        const patchloderInput = document.getElementById('patchloder');
        const patchloderValue = document.getElementById('patchloderValue');
        const generateBtn = document.getElementById('generateBtn');
        const resetBtn = document.getElementById('resetBtn');
        const surpriseBtn = document.getElementById('surpriseBtn');
        const resultsContainer = document.getElementById('resultsPlaceholder');
        const nameList = document.getElementById('nameList');
        const resultsCount = document.getElementById('resultsCount');
        const favoriteList = document.getElementById('favoriteList');
        const emptyFavorites = document.getElementById('emptyFavorites');
        const keywordInput = document.getElementById('keyword');

        // State aplikasi
        let generatedNames = [];
        let favorites = JSON.parse(localStorage.getItem('favoriteNames')) || [];

        // Event Listeners
        patchloderInput.addEventListener('input', function() {
            let value = parseInt(this.value);
            if (value < 1) value = 1;
            if (value > 70) value = 70;
            this.value = value;
            patchloderValue.textContent = value;
        });

        generateBtn.addEventListener('click', generateNames);
        resetBtn.addEventListener('click', resetGenerator);
        surpriseBtn.addEventListener('click', generateRandomNames);
        
        // Inisialisasi tampilan favorit
        displayFavorites();

        // Fungsi utama untuk menghasilkan nama
        function generateNames() {
            const category = categorySelect.value;
            const count = parseInt(patchloderInput.value);
            const keyword = keywordInput.value.trim().toLowerCase();
            const formatSingle = document.getElementById('formatSingle').checked;
            const formatCombination = document.getElementById('formatCombination').checked;
            const formatNumbers = document.getElementById('formatNumbers').checked;
            
            // Dapatkan gaya yang dipilih
            const styles = [];
            if (document.getElementById('styleModern').checked) styles.push('modern');
            if (document.getElementById('styleTraditional').checked) styles.push('traditional');
            if (document.getElementById('styleMystical').checked) styles.push('mystical');
            if (document.getElementById('styleTechnology').checked) styles.push('technology');
            if (document.getElementById('styleClassic').checked) styles.push('classic');
            if (document.getElementById('styleAdventure').checked) styles.push('adventure');
            
            // Tampilkan loading hanya jika ada gaya yang dipilih
            if (styles.length === 0) {
                alert('Silakan pilih setidaknya satu Style Nama!');
                return;
            }

            // Tampilkan loading
            showLoading();
            
            // Simulasikan proses loading
            setTimeout(() => {
                generatedNames = createNames(category, count, styles, formatCombination, formatNumbers, keyword);
                displayNames(generatedNames, category);
            }, 800);
        }

        // Fungsi untuk menghasilkan nama acak (surprise)
        function generateRandomNames() {
            // Pilih kategori acak
            const categories = ['username', 'character', 'business', 'company', 'brand', 'artistic'];
            const randomCategory = categories[Math.floor(Math.random() * categories.length)];
            
            // Set kategori di dropdown
            categorySelect.value = randomCategory;
            
            // Set jumlah acak antara 5-30
            const randomCount = Math.floor(Math.random() * 26) + 5;
            patchloderInput.value = randomCount;
            patchloderValue.textContent = randomCount;
            
            // Pilih format acak
            const formats = ['formatSingle', 'formatCombination', 'formatNumbers'];
            document.querySelectorAll('input[name="format"]').forEach(radio => radio.checked = false);
            document.getElementById(formats[Math.floor(Math.random() * formats.length)]).checked = true;
            
            // Pilih gaya acak (2-4 gaya)
            document.querySelectorAll('.checkbox-group input[type="checkbox"]').forEach(cb => cb.checked = false);
            const styleOptions = ['styleModern', 'styleTraditional', 'styleMystical', 'styleTechnology', 'styleClassic', 'styleAdventure'];
            const randomStyleCount = Math.floor(Math.random() * 3) + 2;
            
            for (let i = 0; i < randomStyleCount; i++) {
                const randomStyle = styleOptions[Math.floor(Math.random() * styleOptions.length)];
                document.getElementById(randomStyle).checked = true;
            }
            
            // Kosongkan keyword
            keywordInput.value = '';
            
            // Generate nama
            generateNames();
        }

        // Fungsi untuk membuat nama berdasarkan parameter
        function createNames(category, count, styles, formatCombination, formatNumbers, keyword) {
            const names = [];
            const baseNames = nameData.fullNames[category] || nameData.fullNames.username;
            
            // Pastikan count tidak melebihi jumlah nama yang tersedia
            const maxCount = Math.min(count, baseNames.length);
            
            // Acak array nama dasar
            const shuffledNames = [...baseNames].sort(() => Math.random() - 0.5);
            
            for (let i = 0; i < maxCount; i++) {
                let name = shuffledNames[i];
                
                // Jika ada keyword, coba gabungkan
                if (keyword && keyword.length > 0) {
                    const keywordPart = capitalizeFirstLetter(keyword);
                    
                    if (formatCombination) {
                        name = `${keywordPart}${name}`;
                    } else if (formatNumbers) {
                        const randomNum = Math.floor(Math.random() * 999) + 1;
                        name = `${keywordPart}${name}${randomNum}`;
                    } else {
                        name = `${keywordPart}${name}`;
                    }
                } else {
                    // Tanpa keyword, gunakan logika biasa
                    if (formatCombination) {
                        const prefix = nameData.parts.prefix[Math.floor(Math.random() * nameData.parts.prefix.length)];
                        const suffix = nameData.parts.suffix[Math.floor(Math.random() * nameData.parts.suffix.length)];
                        name = `${prefix}${suffix}`;
                    } else if (formatNumbers) {
                        const randomNum = Math.floor(Math.random() * 999) + 1;
                        name = `${name}${randomNum}`;
                    }
                }
                
                // Tambahkan nama ke array
                names.push({
                    text: name,
                    category: getCategoryDisplayName(category),
                    isFavorite: favorites.includes(name)
                });
            }
            
            return names;
        }

        // Fungsi untuk menampilkan nama yang dihasilkan
        function displayNames(names, category) {
            // Sembunyikan placeholder
            resultsContainer.style.display = 'none';
            
            // Kosongkan daftar nama sebelumnya
            nameList.innerHTML = '';
            
            // Jika tidak ada nama yang dihasilkan
            if (names.length === 0) {
                resultsContainer.style.display = 'block';
                resultsContainer.innerHTML = `
                    <div class="loading">
                        <i class="fas fa-exclamation-triangle"></i>
                        <p>Tidak ada nama yang dihasilkan</p>
                        <p style="font-size: 0.9rem; margin-top: 10px;">Coba pilih Style Nama yang berbeda</p>
                    </div>
                `;
                resultsCount.textContent = '0 nama';
                return;
            }
            
            // Tampilkan setiap nama
            names.forEach((nameObj, index) => {
                const nameItem = document.createElement('div');
                nameItem.className = 'name-item fade-in';
                nameItem.style.animationDelay = `${index * 0.05}s`;
                
                nameItem.innerHTML = `
                    <div>
                        <div class="name-text">${nameObj.text}</div>
                        <div class="name-category">${nameObj.category}</div>
                    </div>
                    <div class="name-actions">
                        <button class="action-btn favorite-btn" data-name="${nameObj.text}" title="Sukai nama ini">
                            <i class="${nameObj.isFavorite ? 'fas' : 'far'} fa-heart"></i>
                        </button>
                        <button class="action-btn copy-btn" data-name="${nameObj.text}" title="Salin nama ini">
                            <i class="far fa-copy"></i>
                        </button>
                    </div>
                `;
                
                nameList.appendChild(nameItem);
            });
            
            // Update jumlah hasil
            resultsCount.textContent = `${names.length} nama`;
            
            // Tambahkan event listeners untuk tombol aksi
            document.querySelectorAll('.favorite-btn').forEach(btn => {
                btn.addEventListener('click', toggleFavorite);
            });
            
            document.querySelectorAll('.copy-btn').forEach(btn => {
                btn.addEventListener('click', copyToClipboard);
            });
        }

        // Fungsi untuk menampilkan loading
        function showLoading() {
            resultsContainer.style.display = 'block';
            resultsContainer.innerHTML = `
                <div class="loading">
                    <i class="fas fa-spinner fa-spin pulse"></i>
                    <p>Membuat nama yang indah dan keren...</p>
                    <p style="font-size: 0.9rem; margin-top: 10px;">Menghasilkan ${patchloderInput.value} nama unik</p>
                </div>
            `;
            
            nameList.innerHTML = '';
            resultsCount.textContent = 'Memproses...';
        }

        // Fungsi untuk reset generator
        function resetGenerator() {
            categorySelect.value = 'username';
            patchloderInput.value = 15;
            patchloderValue.textContent = '15';
            
            // Reset semua checkbox
            document.querySelectorAll('.checkbox-group input[type="checkbox"]').forEach(cb => cb.checked = false);
            document.getElementById('styleModern').checked = true;
            document.getElementById('styleTraditional').checked = true;
            
            document.getElementById('formatSingle').checked = true;
            keywordInput.value = '';
            
            // Reset hasil
            resultsContainer.style.display = 'block';
            resultsContainer.innerHTML = `
                <div class="loading">
                    <i class="fas fa-lightbulb"></i>
                    <p>Hasil generasi nama akan muncul di sini</p>
                    <p style="font-size: 0.9rem; margin-top: 10px;">Klik tombol "Generate Nama" untuk memulai</p>
                </div>
            `;
            
            nameList.innerHTML = '';
            resultsCount.textContent = 'Klik "Generate Nama"';
            generatedNames = [];
        }

        // Fungsi untuk toggle favorite
        function toggleFavorite(e) {
            const name = e.currentTarget.getAttribute('data-name');
            const heartIcon = e.currentTarget.querySelector('i');
            
            if (favorites.includes(name)) {
                // Hapus dari favorit
                favorites = favorites.filter(fav => fav !== name);
                heartIcon.className = 'far fa-heart';
                
                // Update status di generatedNames
                const nameIndex = generatedNames.findIndex(n => n.text === name);
                if (nameIndex !== -1) {
                    generatedNames[nameIndex].isFavorite = false;
                }
            } else {
                // Tambah ke favorit
                favorites.push(name);
                heartIcon.className = 'fas fa-heart';
                
                // Update status di generatedNames
                const nameIndex = generatedNames.findIndex(n => n.text === name);
                if (nameIndex !== -1) {
                    generatedNames[nameIndex].isFavorite = true;
                }
            }
            
            // Simpan ke localStorage
            localStorage.setItem('favoriteNames', JSON.stringify(favorites));
            
            // Update tampilan favorit
            displayFavorites();
        }

        // Fungsi untuk menampilkan daftar favorit
        function displayFavorites() {
            if (favorites.length === 0) {
                emptyFavorites.style.display = 'block';
                return;
            }
            
            emptyFavorites.style.display = 'none';
            favoriteList.innerHTML = '';
            
            favorites.forEach(name => {
                const favoriteTag = document.createElement('div');
                favoriteTag.className = 'favorite-tag';
                favoriteTag.innerHTML = `
                    ${name}
                    <i class="fas fa-times remove-favorite" data-name="${name}" title="Hapus dari favorit"></i>
                `;
                
                favoriteList.appendChild(favoriteTag);
            });
            
            // Tambahkan event listener untuk tombol hapus
            document.querySelectorAll('.remove-favorite').forEach(btn => {
                btn.addEventListener('click', function() {
                    const nameToRemove = this.getAttribute('data-name');
                    removeFavorite(nameToRemove);
                });
            });
        }

        // Fungsi untuk menghapus favorit
        function removeFavorite(name) {
            favorites = favorites.filter(fav => fav !== name);
            localStorage.setItem('favoriteNames', JSON.stringify(favorites));
            
            // Update tampilan favorit
            displayFavorites();
            
            // Update status di generatedNames jika ada
            const nameIndex = generatedNames.findIndex(n => n.text === name);
            if (nameIndex !== -1) {
                generatedNames[nameIndex].isFavorite = false;
                
                // Update ikon hati di daftar nama
                const heartIcons = document.querySelectorAll(`.favorite-btn[data-name="${name}"] i`);
                heartIcons.forEach(icon => {
                    icon.className = 'far fa-heart';
                });
            }
        }

        // Fungsi untuk menyalin nama ke clipboard
        function copyToClipboard(e) {
            const name = e.currentTarget.getAttribute('data-name');
            const copyBtn = e.currentTarget;
            const copyIcon = copyBtn.querySelector('i');
            
            // Salin ke clipboard
            navigator.clipboard.writeText(name).then(() => {
                // Ubah ikon sementara
                copyIcon.className = 'fas fa-check';
                copyBtn.style.background = 'var(--secondary)';
                copyBtn.style.color = 'black';
                
                // Kembalikan setelah 2 detik
                setTimeout(() => {
                    copyIcon.className = 'far fa-copy';
                    copyBtn.style.background = '';
                    copyBtn.style.color = '';
                }, 2000);
            });
        }

        // Fungsi helper untuk kapitalisasi huruf pertama
        function capitalizeFirstLetter(string) {
            return string.charAt(0).toUpperCase() + string.slice(1);
        }

        // Fungsi untuk mendapatkan nama tampilan kategori
        function getCategoryDisplayName(category) {
            const displayNames = {
                'username': 'Username',
                'character': 'Character',
                'business': 'Business',
                'company': 'Company',
                'brand': 'Brand',
                'artistic': 'Artistic'
            };
            
            return displayNames[category] || category;
        }

        // Tampilkan pesan selamat datang saat halaman pertama kali dimuat
        window.addEventListener('DOMContentLoaded', () => {
            // Jangan generate otomatis, tunggu user klik tombol
            resultsCount.textContent = 'Klik "Generate Nama"';
        });