/********************************************************************
 * ADOBE CONFIDENTIAL
 * __________________
 *
 *  Copyright 2026 Adobe
 *  All Rights Reserved.
 *
 * NOTICE:  All information contained herein is, and remains
 * the property of Adobe and its suppliers, if any. The intellectual
 * and technical concepts contained herein are proprietary to Adobe
 * and its suppliers and are protected by all applicable intellectual
 * property laws, including trade secret and copyright laws.
 * Dissemination of this information or reproduction of this material
 * is strictly forbidden unless prior written permission is obtained
 * from Adobe.
 *******************************************************************/
import type { CartModel, CustomizableOptionEntry } from '../data/models';
/**
 * Returns stored customizable options whose display values cannot be safely
 * replayed to `addProductsToCart` without data loss (locale-formatted date/time
 * strings that Commerce's GraphQL `DateType` rejects, and `file` uploads).
 */
export declare function getNonReplayableCustomizations(entries: CustomizableOptionEntry[] | undefined, excludedUIDs?: ReadonlySet<string>): CustomizableOptionEntry[];
/**
 * Throws before mutating the cart when stored customizations would be silently
 * lost because their display values cannot be safely replayed.
 */
export declare function assertRestorableCustomizations(entries: CustomizableOptionEntry[] | undefined, excludedUIDs?: ReadonlySet<string>): void;
/**
 * Extracts entered customizable option inputs using real `customizable_option_uid`
 * values from `customizableOptionEntries`.
 * Decodes HTML entities on text types (`field`/`area`) that Commerce escapes for
 * cart display, and preserves canonical `Y-m-d H:i:s` date/time values.
 */
export declare function extractStoredEnteredCustomizations(entries: CustomizableOptionEntry[] | undefined): Array<{
    uid: string;
    value: string;
}>;
/**
 * Extracts selectable customizable option value UIDs (`customizable_option_value_uid`)
 * for `selected_options` / `optionsUIDs`.
 */
export declare function extractStoredSelectableCustomizationUIDs(entries: CustomizableOptionEntry[] | undefined): string[];
/**
 * Builds `optionsUIDs` for restoring a removed cart item on Undo,
 * preserving bundle/configurable selections and selectable customizable options.
 */
export declare function buildUndoOptionsUIDs(item: CartModel['items'][number]): string[] | undefined;
/**
 * Builds `enteredOptions` for restoring a removed cart item on Undo,
 * preserving entered customizable options (by real option UID) and per-selection bundle quantities.
 */
export declare function buildUndoEnteredOptions(item: CartModel['items'][number]): Array<{
    uid: string;
    value: string;
}> | undefined;
