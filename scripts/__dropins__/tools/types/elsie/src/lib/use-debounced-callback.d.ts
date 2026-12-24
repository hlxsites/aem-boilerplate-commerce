/********************************************************************
 *  Copyright 2026 Adobe
 *  All Rights Reserved.
 *
 * NOTICE:  Adobe permits you to use, modify, and distribute this
 * file in accordance with the terms of the Adobe license agreement
 * accompanying it.
 *******************************************************************/
import { RefObject } from 'preact';
export interface UseDebouncedCallbackOptions {
    /**
     * Element that gets `data-pending="true"` while a call is waiting. The
     * attribute is set on the DOM directly, so it causes no re-render.
     */
    pendingRef?: RefObject<Element>;
}
export interface DebouncedCallback<Args extends unknown[]> {
    /** Schedules a trailing call with these arguments, resetting the timer. */
    (...args: Args): void;
    /** Drops the pending call, if any. */
    cancel: () => void;
    /** Runs the pending call immediately with the latest arguments, if any. */
    flush: () => void;
    /** Whether a call is waiting for the timer to elapse. */
    isPending: () => boolean;
}
/**
 * Returns a debounced version of `fn` with a stable identity.
 *
 * - The returned function never changes between renders, so it is safe to use
 *   in dependency arrays and event props.
 * - When the timer elapses it calls the `fn` from the latest render, never a
 *   stale closure.
 * - Any pending call is cancelled when the component unmounts.
 * - With `pendingRef`, the referenced element has `data-pending="true"` while a
 *   call is waiting, so e2e tests can wait for it instead of using fixed waits.
 *
 * @param fn - The callback to debounce.
 * @param ms - Delay in milliseconds. Changes apply to the next call.
 * @param options - Optional `pendingRef`.
 * @returns The debounced callback with `cancel`, `flush` and `isPending`.
 */
export declare function useDebouncedCallback<Args extends unknown[]>(fn: (...args: Args) => unknown, ms: number, options?: UseDebouncedCallbackOptions): DebouncedCallback<Args>;
