/** 顯示用:半形括號轉 Figma 使用的全形括號 */
export const fw = (s: string) => s.replace(/\(/g, '（').replace(/\)/g, '）')

/** v3 叫車行程(家 → 大安森林公園)約 1.4 km:里程費 NT$ 30(舊版 4.2 km 為 NT$ 90) */
export const TRIP_KM = 1.4
export const PET_FEE = 80
export const MILEAGE_FEE = 30
/** 車種表(store/seed)的價格以 4.2 km 計;v3 行程較短,里程費少 NT$ 60 */
export const fareOf = (carPrice: number) => carPrice - 60
