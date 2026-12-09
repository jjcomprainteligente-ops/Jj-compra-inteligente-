import { V3_RECIPE_METADATA } from '../data/recipesV3';
import { V3_EDITORIAL_REVIEWS, type V3EditorialReview } from '../data/v3EditorialReviews';
import type { Recipe } from './menus';
import { recipeReviewSignature } from './recipeReviewSignature';

export type V3RecipeCategory = V3EditorialReview['category'];

const reviewsById = new Map(V3_EDITORIAL_REVIEWS.map(review => [review.id, review] as const));

function verifiedReview(recipe: Recipe): V3EditorialReview | undefined {
  const review = reviewsById.get(recipe.id);
  if (!review || V3_RECIPE_METADATA[review.id]?.sourceSha256 !== review.sourceV83Sha256) return;
  if (recipeReviewSignature(recipe) !== review.signature) return;
  return review;
}

export function reviewedV3Category(recipe: Recipe): V3RecipeCategory | undefined {
  return verifiedReview(recipe)?.category;
}

/** A reviewed dietary preference applies to the recipe, while commercial labels and traces are separate. */
export function reviewedV3DietaryPreference(recipe: Recipe): V3EditorialReview['dietary'] | undefined {
  return verifiedReview(recipe)?.dietary;
}

export function reviewedV3IngredientCheck(recipe: Recipe): V3EditorialReview['ingredientCheck'] {
  return verifiedReview(recipe)?.ingredientCheck;
}
