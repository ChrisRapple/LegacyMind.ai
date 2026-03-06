import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
        },
        // LegacyMind custom colors
        'legacy-dark': 'var(--legacy-dark)',
        'legacy-surface': 'var(--legacy-surface)',
        'legacy-surface-light': 'var(--legacy-surface-light)',
        'legacy-blue': 'var(--legacy-blue)',
        'legacy-blue-dark': 'var(--legacy-blue-dark)',
        'omnia-primary': 'var(--omnia-primary)',
        'omnia-secondary': 'var(--omnia-secondary)',
        'orrin-primary': 'var(--orrin-primary)',
        'orrin-secondary': 'var(--orrin-secondary)',
        'lyra-primary': 'var(--lyra-primary)',
        'lyra-secondary': 'var(--lyra-secondary)',
        'arion-primary': 'var(--arion-primary)',
        'arion-secondary': 'var(--arion-secondary)',
        'selis-primary': 'var(--selis-primary)',
        'selis-secondary': 'var(--selis-secondary)',
        'lumen-primary': 'var(--lumen-primary)',
        'lumen-secondary': 'var(--lumen-secondary)',
        'icarus-primary': 'var(--icarus-primary)',
        'icarus-secondary': 'var(--icarus-secondary)',
        'kairo-primary': 'var(--kairo-primary)',
        'kairo-secondary': 'var(--kairo-secondary)',
        'vera-primary': 'var(--vera-primary)',
        'vera-secondary': 'var(--vera-secondary)',
        'eira-primary': 'var(--eira-primary)',
        'eira-secondary': 'var(--eira-secondary)',
        'vox-primary': 'var(--vox-primary)',
        'vox-secondary': 'var(--vox-secondary)',
        'echo-primary': 'var(--echo-primary)',
        'echo-secondary': 'var(--echo-secondary)',
        'nova-primary': 'var(--nova-primary)',
        'nova-secondary': 'var(--nova-secondary)',
        'riven-primary': 'var(--riven-primary)',
        'riven-secondary': 'var(--riven-secondary)',
        'simon-primary': 'var(--simon-primary)',
        'simon-secondary': 'var(--simon-secondary)',
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
