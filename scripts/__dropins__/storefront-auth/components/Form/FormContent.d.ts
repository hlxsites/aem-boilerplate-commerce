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
import { ComponentChildren } from 'preact';
import { FieldsProps, FormProps } from '../../types/index.d.ts';
export interface FormContextValue {
    slots?: FormProps['slots'];
    loading: boolean;
    children?: ComponentChildren;
    className: string;
    fieldsConfig: FieldsProps[];
    formData: Record<string, string | boolean | number>;
    errors: Record<string, string>;
    handleChange: (event: Event) => void;
    handleBlur: (event: Event) => void;
    handleFocus: (event: FocusEvent) => Promise<void>;
}
export declare const FormContext: import("preact").Context<FormContextValue | null>;
/**
 * Renders the form fields and children with the latest `Form` state.
 *
 * `Form` passes this component to its `Slot` without props. The `Slot` can
 * render an older copy of its children until its update effect runs, so the
 * content reads its state from `FormContext` instead. Otherwise that older
 * copy would roll back what the user just typed.
 */
export declare const FormContent: () => import("preact").JSX.Element;
