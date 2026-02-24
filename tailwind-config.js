tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#2f4b6f",
                "primary-dark": "#1a2c42",
                "background-light": "#F7F5F2", // Warm White
                "background-dark": "#15181d",
                "sandstone": "#E6D8C3", // Soft Sandstone
                "sandstone-light": "#F0EAD6", 
                "gold": "#D4A373", // Muted Gold
                "gold-light": "#EED8BF",
                "green-soft": "#7FB069", // Soft Green
                "amber-warm": "#F2C94C", // Warm Amber
                "charcoal": "#2B2B2B", // Charcoal
                "text-secondary": "#6B7280",
            },
            fontFamily: {
                "display": ["Nunito", "sans-serif"],
                "body": ["Nunito", "sans-serif"],
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "2xl": "1rem",
                "full": "9999px"
            },
        },
    },
}
