/**
 * ADOBE CONFIDENTIAL
 * __________________
 * Copyright 2026 Adobe
 * All Rights Reserved.
 * __________________
 * NOTICE: All information contained herein is, and remains
 * the property of Adobe and its suppliers, if any. The intellectual
 * and technical concepts contained herein are proprietary to Adobe
 * and its suppliers and are protected by all applicable intellectual
 * property laws, including trade secret and copyright laws.
 * Dissemination of this information or reproduction of this material
 * is strictly forbidden unless prior written permission is obtained
 * from Adobe.
 */
import type { Option, ProductModel } from '../data/models/index.js';
export type BundleOptionQuantities = Record<string, number>;
/**
 * Rounds a discounted bundle selection unit price to 2 decimals, matching
 * Commerce's Bundle\Pricing\Price\DiscountCalculator::calculateDiscount.
 */
export declare function roundBundleDiscountedUnitPrice(unitPrice: number, priceRatio: number): number;
/**
 * Infers the bundle percentage price ratio from Catalog Service's priceRange.maximum.final.
 * Snaps away 2-decimal rounding drift (e.g. 8.49 / 9.99 -> 0.85) only when a clean
 * percentage reproduces finalMaximumPrice.
 */
export declare function resolveBundlePriceRatio(maxSumFinal: number, finalMaximumPrice: number | undefined, maxFinalItems: Array<{
    unitFinal: number;
    qty: number;
}>): number;
export declare function readCanEditQuantity(value: Record<string, unknown>): boolean;
export declare function readDefaultOptionQuantity(value: Record<string, unknown>): number;
export declare function buildBundleOptionQuantitiesFromOptions(options: Option[] | undefined, optionUIDs: string[] | undefined): BundleOptionQuantities;
export declare function mergeBundleOptionQuantities(previous: BundleOptionQuantities | undefined, options: Option[] | undefined, optionUIDs: string[] | undefined): BundleOptionQuantities;
export declare function bundleOptionQuantitiesToEnteredOptions(quantities: BundleOptionQuantities | undefined): Array<{
    uid: string;
    value: string;
}>;
export declare function bundleOptionQuantitiesFromEnteredOptions(enteredOptions: Array<{
    uid: string;
    value: string;
}> | undefined): BundleOptionQuantities;
export declare function mergeBundleEnteredOptions(enteredOptions: Array<{
    uid: string;
    value: string;
}> | undefined, previous: BundleOptionQuantities | undefined, next: BundleOptionQuantities): Array<{
    uid: string;
    value: string;
}>;
/**
 * Recalculates dynamic bundle prices from shopper-selected per-option quantities.
 * Leaves fixed-price bundles, range prices, and custom-transformed prices unchanged.
 */
export declare function resolveBundlePrices(data: ProductModel | null | undefined, bundleOptionQuantities?: BundleOptionQuantities, selectedOptionUIDs?: string[]): ProductModel['prices'];
