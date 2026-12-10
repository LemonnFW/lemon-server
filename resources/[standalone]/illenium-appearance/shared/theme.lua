Config.Theme = {
    currentTheme = "lemon",
    themes = {
        -- Redesigned UI palette. Colours are "R, G, B" triplets.
        {
            id = "lemon",
            fontFamily = "Inter",

            accent = "253, 217, 3",          -- #FDD903 Lemon Yellow
            accentContrast = "0, 0, 0",      -- text/icons drawn on top of the accent

            black = "0, 0, 0",               -- #000000 Jet Black
            white = "255, 255, 255",         -- used for subtle hover/overlay tints
            background = "0, 0, 0",
            surface = "10, 10, 10",          -- #0A0A0A Charcoal Black
            surfaceRaised = "18, 18, 18",
            border = "26, 26, 26",           -- #1A1A1A Graphite

            text = "255, 255, 255",          -- #FFFFFF Pure White
            textMuted = "189, 189, 189",     -- #BDBDBD Light Gray

            radius = "10px",
            radiusSm = "6px",
            radiusPill = "999px"
        },
        -- Lemon: the server UI theme (lemon_ui /uitheme) picks one of these; see game/nui.lua.
        {
            id = "lemon_modern",             -- Modern: frosted dark glass, soft corners, one calm accent
            fontFamily = "Geist Variable",
            accent = "168, 184, 255",        -- #A8B8FF periwinkle
            accentContrast = "16, 19, 28",
            black = "0, 0, 0",
            white = "255, 255, 255",
            background = "19, 21, 26",
            surface = "19, 21, 26",
            surfaceRaised = "38, 42, 49",
            border = "54, 59, 70",
            text = "243, 244, 246",
            textMuted = "180, 185, 195",
            radius = "16px",
            radiusSm = "10px",
            radiusPill = "999px"
        },
        {
            id = "lemon_future",             -- Futuristic: near-black, cyan lines, square corners
            fontFamily = "Chakra Petch",
            accent = "0, 229, 255",          -- #00E5FF cyan
            accentContrast = "0, 16, 20",
            black = "0, 0, 0",
            white = "0, 229, 255",           -- hover/overlay tints glow cyan
            background = "3, 10, 16",
            surface = "3, 10, 16",
            surfaceRaised = "10, 28, 38",
            border = "19, 112, 127",
            text = "214, 248, 255",
            textMuted = "132, 182, 196",
            radius = "0px",
            radiusSm = "0px",
            radiusPill = "0px"
        },
        {
            id = "default",
            borderRadius = "4px",
            fontColor = "255, 255, 255",
            fontColorHover = "255, 255, 255",
            fontColorSelected = "0, 0, 0",
            fontFamily = "Inter",
            primaryBackground = "0, 0, 0",
            primaryBackgroundSelected = "255, 255, 255",
            secondaryBackground = "0, 0, 0",
            scaleOnHover = false,
            sectionFontWeight = "normal",
            smoothBackgroundTransition = false
        },
        {
            id = "qb-core",
            borderRadius = "3vh",
            fontColor = "255, 255, 255",
            fontColorHover = "255, 255, 255",
            fontColorSelected = "255, 255, 255",
            fontFamily = "Poppins",
            primaryBackground = "220, 20, 60",
            primaryBackgroundSelected = "220, 20, 60",
            secondaryBackground = "23, 23, 23",
            scaleOnHover = true,
            sectionFontWeight = "bold",
            smoothBackgroundTransition = true
        },
        {
            id = "project-sloth",
            borderRadius = "6vh",
            fontColor = "255, 255, 255",
            fontColorHover = "255, 255, 255",
            fontColorSelected = "255, 255, 255",
            fontFamily = "Inter",
            primaryBackground = "2, 241, 181",
            primaryBackgroundSelected = "2, 241, 181",
            secondaryBackground = "27, 24, 69",
            scaleOnHover = true,
            sectionFontWeight = "bold",
            smoothBackgroundTransition = false
        },
        {
            id = "not-heavily-inspired",
            borderRadius = "10vh",
            fontColor = "255, 255, 255",
            fontColorHover = "255, 255, 255",
            fontColorSelected = "255, 255, 255",
            fontFamily = "Inter",
            primaryBackground = "149, 239, 119",
            primaryBackgroundSelected = "242, 163, 101",
            secondaryBackground = "25, 46, 70",
            scaleOnHover = true,
            sectionFontWeight = "bold",
            smoothBackgroundTransition = false
        }
    }
}
