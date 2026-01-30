import { UUIDTypes } from "uuid";

export interface ModuleCreateModel{
    courseId:UUIDTypes;
    module_title:string;
    module_order:number;
    module_html_url:string;
    is_active:boolean
}