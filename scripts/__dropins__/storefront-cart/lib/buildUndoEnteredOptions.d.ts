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
import type { CartModel } from '../data/models';
/**
 * Builds `optionsUIDs` for restoring a removed cart item on Undo, preserving
 * bundle or configurable UIDs along with selectable customizable option UIDs.
 */
export declare function buildUndoOptionUIDs(item: CartModel['items'][number]): string[] | undefined;
/**
 * Builds `enteredOptions` for restoring a removed cart item on Undo.
 * Uses UID-bearing `customizableOptionEntries` when present (decoding HTML
 * entities on text fields) and appends per-selection bundle quantities.
 */
export declare function buildUndoEnteredOptions(item: CartModel['items'][number]): Array<{
    uid: string;
    value: string;
}> | undefined;
