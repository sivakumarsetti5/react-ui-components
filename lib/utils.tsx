import { type ClassValue,clsx } from "clsx";
import {twMerge} from "tailwind-merge"

export function cn(...inputs:ClassValue[]){
    return twMerge(clsx(inputs))
}

// clsx helps you to write conditional classes easily
// twMerge helps you to removes conflicting tailwind classes