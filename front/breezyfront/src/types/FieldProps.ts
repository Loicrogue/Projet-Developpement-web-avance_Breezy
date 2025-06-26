import React from 'react';

export type FieldProps = {
    name: string;
    label: string;
    type?: string;
    value?: string | File;
    required?: boolean;
    placeholder?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
};
