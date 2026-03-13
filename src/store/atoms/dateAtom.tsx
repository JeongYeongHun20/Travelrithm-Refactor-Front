import dayjs from 'dayjs';
import { atom } from 'jotai';


export const startDateAtom = atom(dayjs());
export const endDateAtom = atom(dayjs())
