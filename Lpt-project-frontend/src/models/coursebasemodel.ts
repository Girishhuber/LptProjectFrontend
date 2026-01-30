import { UUIDTypes } from "uuid";

export interface CoursebaseModel{
    courseId:UUIDTypes
    course_title:string;
    course_description:string;
    is_active:boolean;
    thumbnail:string;
    created_on:Date;
}