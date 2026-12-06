export function validateRegistrationData(data: any): { isValid: boolean; error?: string } {
  if (!data) return { isValid: false, error: 'Registration payload required.' };
  if (!data.name || typeof data.name !== 'string' || data.name.trim().length < 2) {
    return { isValid: false, error: 'Valid full name is required.' };
  }
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return { isValid: false, error: 'A valid email address is required.' };
  }
  if (!data.phone || data.phone.trim().length < 10) {
    return { isValid: false, error: 'A valid 10-digit phone number is required.' };
  }
  if (!['customer', 'transporter', 'admin'].includes(data.role)) {
    return { isValid: false, error: 'Role must be customer, transporter, or admin.' };
  }
  if (!data.district || !data.villageOrCity) {
    return { isValid: false, error: 'Village/City and District in Maharashtra are required.' };
  }
  return { isValid: true };
}
