import { atom } from 'jotai';
import { endDateAtom, startDateAtom } from '../atoms/dateAtom';


export const getStartDateAtom = atom((get) => {
  const startDate = get(startDateAtom);
  return startDate.format('YYYY-MM-DD')
});


export const getEndDateAtom = atom((get) => {
    const endDate = get(endDateAtom);
    return endDate.format('YYYY-MM-DD')
});