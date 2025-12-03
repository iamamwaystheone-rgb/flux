export type KycStatus = 'none' | 'pending' | 'verified' | 'rejected';
export async function startKyc(userId: string, provider: 'ramp'|'transak'|'moonpay') { return { status: 'pending', url: 'https://provider/kyc/session' }; }
export async function getKycStatus(_userId: string) { return { status: 'verified' as KycStatus }; }
