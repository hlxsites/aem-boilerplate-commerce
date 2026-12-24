/********************************************************************
 *  Copyright 2026 Adobe
 *  All Rights Reserved.
 *
 * NOTICE:  Adobe permits you to use, modify, and distribute this
 * file in accordance with the terms of the Adobe license agreement
 * accompanying it.
 *******************************************************************/
/**
 * Returns a ref that always holds the value from the latest render.
 *
 * Use it to read the newest props or callbacks from timers, event listeners or
 * other long-lived closures without recreating them on every render.
 *
 * @param value - The value to track.
 * @returns A stable ref whose `current` is the latest `value`.
 */
export declare function useLatest<T>(value: T): {
    readonly current: T;
};
