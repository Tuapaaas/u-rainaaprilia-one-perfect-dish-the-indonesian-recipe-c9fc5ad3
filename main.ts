import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `RAWON — Surabaya's Black Beef Soup (serves 4)

Ingredients: 600 g beef shank, cubed 4 cm; 4 keluak nuts, soaked overnight, flesh scooped; 1.5 L water; 2 tbsp oil; 6 shallots; 4 garlic cloves; 3 cm galangal; 2 cm turmeric; 2 cm ginger; 3 candlenuts; 1 tsp coriander; 1/2 tsp cumin; 2 bay leaves; 2 kaffir lime leaves; 1 lemongrass stalk, bruised; 1 tsp salt; 1 tsp palm sugar; sprouts, lime wedges, and sambal to serve.

Blend shallots, garlic, galangal, turmeric, ginger, candlenuts, coriander, cumin, and keluak flesh into a smooth paste. Fry in oil over medium heat 5 minutes until fragrant and dark. Add beef, sear 3 minutes, then pour in water with bay, lime leaves, and lemongrass. Simmer on low 90 minutes, until beef yields to a fork and broth turns deep black-brown. Season with salt and palm sugar, rest 10 minutes.

Serve over rice with crisp sprouts and a squeeze of lime. Keluak gives an earthy, almost chocolate depth; the meat falls apart in glossy, gently peppery broth.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf-8");
console.log(`Wrote entry.txt (${recipe.length} chars) to ${outDir}`);
