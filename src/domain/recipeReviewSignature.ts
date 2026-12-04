import { normalizeIngredientName, type Recipe } from './menus';

/** Bind a culinary decision to the ingredients, conditions, steps and warnings that were reviewed. */
export function recipeReviewSignature(recipe: Recipe): string {
  return JSON.stringify([
    ['measured', recipe.ingredients.map(ingredient => JSON.stringify([
      normalizeIngredientName(ingredient.name), ingredient.quantityMilli,
      ingredient.unit, ingredient.category, ingredient.note ?? '',
    ])).sort()],
    ['unmeasured', (recipe.unmeasuredIngredients ?? []).map(({ name, note }) =>
      JSON.stringify([normalizeIngredientName(name), note ?? ''])).sort()],
    ['editorial', recipe.editorialNotes ?? []],
    ['steps', recipe.steps],
    ['allergenNote', recipe.allergenNote],
  ]);
}
