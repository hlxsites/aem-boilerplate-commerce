/********************************************************************
 *  Copyright 2026 Adobe
 *  All Rights Reserved.
 *
 * NOTICE:  Adobe permits you to use, modify, and distribute this
 * file in accordance with the terms of the Adobe license agreement
 * accompanying it.
 *******************************************************************/
type Handler<Args extends unknown[]> = ((...args: Args) => unknown) | undefined;
/**
 * Combines a component's internal event handler with the consumer's handler so
 * both run, instead of `{...props}` silently replacing one with the other.
 *
 * The internal handler runs first so the component's own state stays correct,
 * then the consumer's handler runs with the same arguments.
 *
 * @param internal - The component's own handler.
 * @param external - The handler passed in by the consumer, usually from props.
 * @returns A handler that calls both.
 */
export declare function composeEventHandlers<Args extends unknown[]>(internal: Handler<Args>, external?: undefined): (...args: Args) => void;
export declare function composeEventHandlers<Args extends unknown[]>(internal: NoInfer<Handler<Args>>, external: Handler<Args>): (...args: Args) => void;
export {};
