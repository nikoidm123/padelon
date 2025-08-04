export interface MembershipTier {
  id: string
  nameEn: string
  nameId: string
  price: string
  popular?: boolean
  features: {
    bookingHours: {
      en: string
      id: string
    }
    playingTime: {
      en: string
      id: string
    }
    freeMerchandise: {
      en: string
      id: string
    }
    memberTournament: boolean
    privateTraining: {
      en: string
      id: string
    }
    vipLockerLounge: boolean
    freeTowel: boolean
    discounts: {
      racketRental: number
      ballPurchase: number
      ballRental: number
      padelonProducts: number
    }
    membershipCard: boolean
    welcomeDrink: boolean
    recoveryZone: boolean
    exclusiveCommunity: boolean
    birthdayGift: boolean
  }
}

export const membershipTiers: MembershipTier[] = [
  {
    id: 'slay-basic',
    nameEn: 'SLAY BASIC',
    nameId: 'SLAY BASIC',
    price: 'Rp350.000',
    features: {
      bookingHours: {
        en: '8 hours',
        id: '8 jam'
      },
      playingTime: {
        en: 'Off-peak hours',
        id: 'Off-peak hours'
      },
      freeMerchandise: {
        en: 'PADELON T-shirt',
        id: 'Kaos PADELON'
      },
      memberTournament: true,
      privateTraining: {
        en: 'Not Included',
        id: 'Tidak Termasuk'
      },
      vipLockerLounge: false,
      freeTowel: false,
      discounts: {
        racketRental: 5,
        ballPurchase: 5,
        ballRental: 5,
        padelonProducts: 5
      },
      membershipCard: true,
      welcomeDrink: true,
      recoveryZone: true,
      exclusiveCommunity: true,
      birthdayGift: true
    }
  },
  {
    id: 'slay-pro',
    nameEn: 'SLAY PRO',
    nameId: 'SLAY PRO',
    price: 'Rp850.000',
    popular: true,
    features: {
      bookingHours: {
        en: '20 hours',
        id: '20 jam'
      },
      playingTime: {
        en: 'All hours',
        id: 'Semua waktu'
      },
      freeMerchandise: {
        en: 'Merchandise Pack',
        id: 'Merchandise Pack'
      },
      memberTournament: true,
      privateTraining: {
        en: 'Included',
        id: 'Termasuk'
      },
      vipLockerLounge: false,
      freeTowel: true,
      discounts: {
        racketRental: 15,
        ballPurchase: 15,
        ballRental: 15,
        padelonProducts: 15
      },
      membershipCard: true,
      welcomeDrink: true,
      recoveryZone: true,
      exclusiveCommunity: true,
      birthdayGift: true
    }
  },
  {
    id: 'slay-elite',
    nameEn: 'SLAY ELITE',
    nameId: 'SLAY ELITE',
    price: 'Rp1.500.000',
    features: {
      bookingHours: {
        en: 'Unlimited (Fair Use)',
        id: 'Tanpa batas (Fair Use)'
      },
      playingTime: {
        en: 'All hours',
        id: 'Semua waktu'
      },
      freeMerchandise: {
        en: 'Merchandise Pack',
        id: 'Merchandise Pack'
      },
      memberTournament: true,
      privateTraining: {
        en: '1x/month',
        id: '1x/bulan'
      },
      vipLockerLounge: true,
      freeTowel: true,
      discounts: {
        racketRental: 20,
        ballPurchase: 20,
        ballRental: 20,
        padelonProducts: 20
      },
      membershipCard: true,
      welcomeDrink: true,
      recoveryZone: true,
      exclusiveCommunity: true,
      birthdayGift: true
    }
  }
]