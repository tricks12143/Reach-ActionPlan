import { StringLiteral } from "typescript";

export interface IOptionsEntity {
    key: string;
    text: string;   
}

export interface ICurrentChannelsEntity{
    
}

export interface IChannelsEntity {
    id: string;
    name: string;
    translations: {
        de: string;
        en: string;
        ch: string;
        jp: string;
    };
    customPropertyNames: any;
}

export interface IFormDataEntity {
    formId: string;
    background: string;
    colorText: string;
    label: string;
    radius: string;
    type: string;
    dropshadow: boolean;
    channels: string[];
}