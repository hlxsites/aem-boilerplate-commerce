/********************************************************************
 *  Copyright 2026 Adobe
 *  All Rights Reserved.
 *
 * NOTICE:  Adobe permits you to use, modify, and distribute this
 * file in accordance with the terms of the Adobe license agreement
 * accompanying it.
 *******************************************************************/
export interface UseControllableStateOptions<T> {
    /** Controlled value. When not `undefined`, it is the source of truth. */
    value?: T;
    /** Initial value used while uncontrolled. */
    defaultValue: T | (() => T);
    /** Called with the next value whenever it changes. */
    onChange?: (value: T) => void;
}
export type ControllableStateSetter<T> = (next: T | ((prev: T) => T)) => void;
/**
 * Manages state for a component that can be either controlled or uncontrolled.
 *
 * - Controlled (`value !== undefined`): the returned value always mirrors
 *   `value`; the setter only calls `onChange` and the parent decides whether to
 *   apply the change.
 * - Uncontrolled: the hook stores the value internally, starting from
 *   `defaultValue`, and also calls `onChange`.
 *
 * `onChange` is only called when the next value differs (`Object.is`) from the
 * current one. The setter has a stable identity and accepts an updater
 * function.
 *
 * @param options - The controlled `value`, the uncontrolled `defaultValue` and
 *   the `onChange` callback.
 * @returns A `[value, setValue]` tuple, like `useState`.
 */
export declare function useControllableState<T>({ value, defaultValue, onChange, }: UseControllableStateOptions<T>): [T, ControllableStateSetter<T>];
