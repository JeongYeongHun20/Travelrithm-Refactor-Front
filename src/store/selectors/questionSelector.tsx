import { atom } from 'jotai';
import { categoryAtom, countAtom, dayLengthAtom, fatigueAtom, locationAtom, movementAtom, purposeAtom, tasteAtom } from '../atoms/questionAtom';


export const getCountAtom = atom((get) => {
  const count = get(countAtom);
  return count
});


export const getLocationAtom = atom((get) => {
    const location = get(locationAtom);
    return location
});

export const getCategoryAtom = atom((get) => {
    const category = get(categoryAtom)
    return category
})

export const getTasteAtom = atom((get) => {
    const taste = get(tasteAtom)
    return taste
})

export const getPurposeAtom = atom((get) => {
    const purpose = get(purposeAtom)
    return purpose
})

export const getMovementAtom = atom((get) => {
    const movement = get(movementAtom)
    return movement
})

export const getDayLengthAtom = atom((get) => {
    const dayLength = get(dayLengthAtom)
    return dayLength
})


export const getFatigueAtom = atom((get) => {
    const fatigue = get(fatigueAtom);
    return fatigue
});