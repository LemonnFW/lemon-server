return {
    updateInterval = 5, -- how often to update player data in minutes

    money = {
        ---@alias MoneyType 'cash' | 'bank' | 'crypto'
        ---@alias Money {cash: number, bank: number, crypto: number}
        ---@type Money
        moneyTypes = { cash = 500, bank = 5000, crypto = 0 }, -- type = startamount - Add or remove money types for your server (for ex. blackmoney = 0), remember once added it will not be removed from the database!
        dontAllowMinus = { 'cash', 'bank', 'crypto' }, -- [LEMON PATCH] no account may go below zero: a purchase you can't afford is refused
        paycheckTimeout = 10, -- The time in minutes that it will give the paycheck
        paycheckSociety = false -- If true paycheck will come from the society account that the player is employed at
    },

    player = {
        hungerRate = 4.2, -- Rate at which hunger goes down.
        thirstRate = 3.8, -- Rate at which thirst goes down.

        ---@enum BloodType
        bloodTypes = {
            'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-',
        },

        ---@alias UniqueIdType 'citizenid' | 'AccountNumber' | 'PhoneNumber' | 'FingerId' | 'WalletId' | 'SerialNumber'
        ---@type table<UniqueIdType, {valueFunction: function}>
        identifierTypes = {
            citizenid = {
                valueFunction = function()
                    return lib.string.random('A.......')
                end,
            },
            AccountNumber = {
                valueFunction = function()
                    return ('LS%02d%04d%04d'):format(math.random(10, 99), math.random(0, 9999), math.random(0, 9999)) -- [LEMON] same format as lemon_banking
                end,
            },
            PhoneNumber = {
                valueFunction = function()
                    return math.random(100,999) .. math.random(1000000,9999999)
                end,
            },
            FingerId = {
                valueFunction = function()
                    return lib.string.random('...............')
                end,
            },
            WalletId = {
                valueFunction = function()
                    return 'QB-' .. math.random(11111111, 99999999)
                end,
            },
            SerialNumber = {
                valueFunction = function()
                    return math.random(11111111, 99999999)
                end,
            },
        }
    },

    ---@alias TableName string
    ---@alias ColumnName string
    ---@type [TableName, ColumnName][]
    characterDataTables = { -- [LEMON] only tables that exist; lemon_ resources add theirs here
        {'playerskins', 'citizenid'},
        {'player_outfits', 'citizenid'},
        {'lemon_characters', 'citizenid'},
        {'lemon_bank_cards', 'citizenid'},
        {'lemon_bank_members', 'citizenid'},
        {'lemon_bank_accounts', 'owner'},   -- savings and shared accounts they own
        -- lemon_bank_loans is NOT listed: a deleted character's unpaid loan stays on file (it
        -- defaults and follows the player to their other characters). See lemon_banking.
        {'lemon_bank_credit', 'citizenid'},
        {'lemon_phone_contacts', 'owner'},
        {'lemon_phone_settings', 'citizenid'},
        {'lemon_phone_mail', 'citizenid'},
        {'lemon_phone_profiles', 'citizenid'},
        {'lemon_phone_media', 'citizenid'},
        {'lemon_phone_listings', 'citizenid'},
        {'lemon_phone_shadow', 'citizenid'},
        {'lemon_network', 'citizenid'},
        {'lemon_ems_stats', 'citizenid'},
        {'lemon_police_notes', 'citizenid'},
        {'lemon_police_dna', 'citizenid'},
        {'lemon_licenses', 'citizenid'},
        {'lemon_licenses_points', 'citizenid'},
        {'lemon_licenses_apps', 'citizenid'},
        {'lemon_guns_orders', 'citizenid'},
        {'lemon_wild_tags', 'citizenid'},
        {'lemon_wild_catch', 'citizenid'},
        {'lemon_housing_storage', 'citizenid'},
        {'lemon_crime_heat', 'citizenid'},
        {'lemon_crime_daily', 'citizenid'},
        {'lemon_crime_payouts', 'citizenid'},
        {'lemon_restoration_projects', 'owner'},
        {'lemon_dept_duty', 'cid'},
        {'lemon_dept_apps', 'cid'},
        {'lemon_dept_certs', 'cid'},
        {'lemon_dept_bonuses', 'cid'},
        {'lemon_racing_racers', 'cid'},
        {'lemon_racing_times', 'cid'},
        {'lemon_racing_ratings', 'cid'},
        {'lemon_racing_results', 'cid'},
        {'player_groups', 'citizenid'},
        {'players', 'citizenid'},
    }, -- Rows to be deleted when the character is deleted

    server = {
        pvp = true, -- Enable or disable pvp on the server (Ability to shoot other players)
        closed = false, -- Set server closed (no one can join except people with ace permission 'qbadmin.join')
        closedReason = 'Server Closed', -- Reason message to display when people can't join the server
        whitelist = false, -- Enable or disable whitelist on the server
        whitelistPermission = 'admin', -- Permission that's able to enter the server when the whitelist is on
        discord = '', -- Discord invite link
        checkDuplicateLicense = true, -- Check for duplicate rockstar license on join
        ---@deprecated use cfg ACE system instead
        requireOptIn = true, -- Set to false to disable the requirement to use the /optin command before accessing admin commands
        permissions = { 'god', 'admin', 'mod' }, -- Add as many groups as you want here after creating them in your server.cfg
    },

    characters = {
        playersNumberOfCharacters = { -- Define maximum amount of player characters by rockstar license (you can find this license in your server's database in the player table)
            ['license2:xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'] = 5,
        },

        defaultNumberOfCharacters = 3, -- Define maximum amount of default characters (maximum 3 characters defined by default)
        enableHealthInitialization = true, -- Restore health on spawn when qbx_medical is not running. Disable if another medical resource owns health initialization.
    },

    -- this configuration is for core events only. putting other webhooks here will have no effect
    logging = {
        webhook = {
            ['default'] = nil, -- default
            ['joinleave'] = nil, -- default
            ['ooc'] = nil, -- default
            ['anticheat'] = nil, -- default
            ['playermoney'] = nil, -- default
        },
        role = {} -- Role to tag for high priority logs. Roles use <@%roleid> and users/channels are <@userid/channelid>
    },

    persistence = {
        lockState = 'lock', -- 'lock' : vehicle will be locked when spawned, 'unlock' : vehicle will be unlocked when spawned
    },

    -- [LEMON] keys and locks are owned by lemon_vehiclekeys (key items for owned cars, virtual keys otherwise)
    giveVehicleKeys = function(src, plate, vehicle)
        return exports.lemon_vehiclekeys:GiveTempKey(src, vehicle)
    end,

    setVehicleLock = function(vehicle, state)
        exports.lemon_vehiclekeys:SetLocked(vehicle, state == 'lock' or state == true or state == 2)
    end,

    getSocietyAccount = function(accountName)
        return exports.lemon_banking:GetSocietyBalance(accountName) -- [LEMON]
    end,

    removeSocietyMoney = function(accountName, payment)
        return exports.lemon_banking:RemoveSocietyMoney(accountName, payment) -- [LEMON]
    end,

    ---Paycheck function
    ---@param player Player Player object
    ---@param payment number Payment amount
    sendPaycheck = function (player, payment)
        player.Functions.AddMoney('bank', payment, ('Paycheck: %s'):format(player.PlayerData.job.label)) -- [LEMON] shows on statements
        Notify(player.PlayerData.source, locale('info.received_paycheck', payment))
        TriggerEvent('qbx_core:server:onPaycheck', player.PlayerData.source, payment)
    end,
}
