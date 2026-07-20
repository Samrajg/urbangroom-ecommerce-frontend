/**
 * Recommends a custom AM/PM grooming routine based on skin profile answers.
 * Returns AM steps, PM steps, and list of recommended product IDs.
 */
export function recommendRoutine({ skinType, beardType, mainConcern, sunExposure }) {
  const amSteps = [];
  const pmSteps = [];
  const recommendedProductIds = [];

  // 1. Cleansing (Face Wash)
  if (skinType === 'oily' || mainConcern === 'acne') {
    amSteps.push({
      step: 'Cleanse (AM)',
      instruction: 'Wash your face with Charcoal Face Wash to remove excess sebum and clean pores.',
      productId: 102,
      productName: 'Charcoal Face Wash',
      price: '₹ 299'
    });
    recommendedProductIds.push(102);
  } else {
    amSteps.push({
      step: 'Cleanse (AM)',
      instruction: 'Rinse with cold water or a gentle cleanser to preserve natural moisture.',
      productId: null
    });
  }

  // 2. Exfoliation (PM Step, 2-3x per week)
  if (skinType === 'oily' || mainConcern === 'dryness' || mainConcern === 'acne') {
    pmSteps.push({
      step: 'Exfoliate (PM, 2-3x/week)',
      instruction: 'Gently rub skin with Exfoliating Scrub to clear dead skin and prevent blackheads.',
      productId: 202,
      productName: 'Exfoliating Scrub',
      price: '₹ 199'
    });
    recommendedProductIds.push(202);
  }

  // 3. Beard Care
  if (beardType === 'full' || beardType === 'stubble' || beardType === 'patchy') {
    amSteps.push({
      step: 'Beard Care (AM)',
      instruction: 'Massage 3-4 drops of Premium Beard Oil into your skin and hair to eliminate itchiness.',
      productId: 101,
      productName: 'Premium Beard Oil',
      price: '₹ 499'
    });
    recommendedProductIds.push(101);

    if (beardType === 'full') {
      pmSteps.push({
        step: 'Beard Conditioning (PM)',
        instruction: 'Style and lock in moisture with Beard Balm before heading out or sleeping.',
        productId: 203,
        productName: 'Beard Balm',
        price: '₹ 249'
      });
      recommendedProductIds.push(203);
    }
  }

  // 4. Moisturization
  if (skinType === 'dry' || mainConcern === 'dryness') {
    amSteps.push({
      step: 'Hydrate (AM)',
      instruction: 'Apply Hydrating Face Cream generously to shield your skin barrier.',
      productId: 103,
      productName: 'Hydrating Face Cream',
      price: '₹ 399'
    });
    pmSteps.push({
      step: 'Repair (PM)',
      instruction: 'Slather on Hydrating Face Cream to restore moisture levels overnight.',
      productId: 103,
      productName: 'Hydrating Face Cream',
      price: '₹ 399'
    });
    recommendedProductIds.push(103);
  } else {
    // Oily / Normal / Combination
    pmSteps.push({
      step: 'Hydrate (PM)',
      instruction: 'Apply a light, even layer of Hydrating Face Cream to lock in bedtime hydration.',
      productId: 103,
      productName: 'Hydrating Face Cream',
      price: '₹ 399'
    });
    recommendedProductIds.push(103);
  }

  // 5. Sun protection (if sun exposure is high or medium)
  if (sunExposure === 'high' || sunExposure === 'medium') {
    amSteps.push({
      step: 'Protect (AM)',
      instruction: 'Apply broad-spectrum SPF sunscreen to protect skin cells from UV damage.',
      productId: null
    });
  }

  // 6. Fragrance (Bonus recommendation)
  if (sunExposure === 'high') {
    amSteps.push({
      step: 'Signature Scent (AM)',
      instruction: 'Finish with 3 sprays of Signature Cologne for long-lasting fresh aroma.',
      productId: 201,
      productName: 'Signature Cologne',
      price: '₹ 1,299'
    });
    recommendedProductIds.push(201);
  }

  // Always clean up duplicates
  const uniqueProductIds = [...new Set(recommendedProductIds)];

  return {
    amSteps,
    pmSteps,
    productIds: uniqueProductIds
  };
}
