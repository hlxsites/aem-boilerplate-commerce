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
/**
 * Splits messages by line and removes repeated lines, keeping the first order.
 * Commerce can return the same text in several errors or join lines with "\n".
 */
export declare const uniqueErrorMessages: (messages: Array<string | null | undefined>) => string[];
/**
 * Returns one entry per item error, without lines already shown for the same item.
 * An error with several new lines stays as one entry, joined with "\n".
 */
export declare const uniqueItemErrors: (items: Array<{
    uid: string;
    errors?: Array<{
        message: string;
    }> | null;
}>) => Array<{
    uid: string;
    text: string;
}>;
