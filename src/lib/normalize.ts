export const normalizePhone = (phone: string) => phone.replace(/\D/g, "");

export const plateKey = (plate: string) => plate.replace(/[\s-]/g, "");
