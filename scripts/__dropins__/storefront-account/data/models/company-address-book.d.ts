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
import { CompanyAddressModel } from './company-address';
export interface CompanyAddressesModel {
    items: CompanyAddressModel[];
    pageInfo: {
        currentPage: number;
        pageSize: number;
        totalPages: number;
    };
    totalCount: number;
}
export interface CompanyAddressBookConfigModel {
    addressBookEnabled: boolean;
    addressBookCustomShippingAddressEnabled: boolean;
}
export interface CompanyAddressBookModel extends CompanyAddressBookConfigModel {
    addresses: CompanyAddressesModel;
    hasDefaultShippingAddress?: boolean;
    hasDefaultBillingAddress?: boolean;
}
