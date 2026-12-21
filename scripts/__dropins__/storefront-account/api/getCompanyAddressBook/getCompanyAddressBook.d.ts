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
import { CompanyAddressBookModel } from '../../data/models';
import { GetCompanyAddressBookOptions } from '../../types';
export interface CompanyAddressBookPageError extends Error {
    isCompanyAddressBookPageError: true;
    addressBookEnabled: boolean;
    addressBookCustomShippingAddressEnabled: boolean;
}
export declare const isCompanyAddressBookPageError: (error: unknown) => error is CompanyAddressBookPageError;
export declare const getCompanyAddressBook: (options?: GetCompanyAddressBookOptions) => Promise<CompanyAddressBookModel>;
