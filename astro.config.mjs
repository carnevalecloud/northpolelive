import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({site:'https://northpole.carnevaledesign.com', output:'static', vite:{plugins:[tailwindcss()]}});
