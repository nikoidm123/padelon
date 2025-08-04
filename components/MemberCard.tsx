import { useLanguage } from "../contexts/LanguageContext"

interface MemberCardProps {
  tier: 'basic' | 'pro' | 'elite'
  memberName?: string
}

export function MemberCard({ tier, memberName = "JOHN DOE" }: MemberCardProps) {
  const { language } = useLanguage()

  const cardStyles = {
    basic: {
      gradient: "bg-gradient-to-br from-slate-700 to-slate-900",
      accent: "bg-slate-500",
      tierName: "SLAY BASIC"
    },
    pro: {
      gradient: "bg-gradient-to-br from-primary to-green-700",
      accent: "bg-green-400",
      tierName: "SLAY PRO"
    },
    elite: {
      gradient: "bg-gradient-to-br from-yellow-600 to-amber-800",
      accent: "bg-yellow-400",
      tierName: "SLAY ELITE"
    }
  }

  const currentStyle = cardStyles[tier]
  const cardNumber = `${tier.toUpperCase().slice(0, 2)}${Math.random().toString().slice(2, 8)}`
  const expiryDate = "12/26"

  return (
    <div className="relative w-full max-w-sm mx-auto">
      {/* Card Container */}
      <div className={`relative w-full aspect-[1.6/1] rounded-2xl ${currentStyle.gradient} p-4 sm:p-6 text-white shadow-2xl overflow-hidden`}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div 
            className="absolute inset-0" 
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.2'%3E%3Cpath d='M20 20c0 5.5-4.5 10-10 10s-10-4.5-10-10 4.5-10 10-10 10 4.5 10 10zm10 0c0 5.5-4.5 10-10 10s-10-4.5-10-10 4.5-10 10-10 10 4.5 10 10z'/%3E%3C/g%3E%3C/svg%3E")`,
            }}
          ></div>
        </div>

        {/* PADELON Logo Area */}
        <div className="relative z-10 flex justify-between items-start mb-3 sm:mb-4">
          <div>
            <h3 className="text-lg sm:text-xl font-bold tracking-wider">PADELON</h3>
            <p className="text-xs opacity-80">Let's Play & Slay</p>
          </div>
          <div className={`w-6 h-6 sm:w-8 sm:h-8 ${currentStyle.accent} rounded-full flex items-center justify-center`}>
            <svg className="w-3 h-3 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
        </div>

        {/* Card Details */}
        <div className="relative z-10 flex flex-col justify-between h-full">
          <div>
            {/* Card Number */}
            <div className="mb-3 sm:mb-4">
              <p className="text-xs opacity-70 mb-1">Card Number</p>
              <p className="text-sm sm:text-lg font-mono tracking-widest">{cardNumber}</p>
            </div>

            {/* Member Name */}
            <div className="mb-2">
              <p className="text-xs opacity-70 mb-1">Member Name</p>
              <p className="text-xs sm:text-sm font-medium tracking-wide">{memberName}</p>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="flex justify-between items-end mt-auto">
            <div>
              <p className="text-xs opacity-70 mb-1">Tier</p>
              <p className="text-xs sm:text-sm font-bold">{currentStyle.tierName}</p>
            </div>
            <div>
              <p className="text-xs opacity-70 mb-1">Expires</p>
              <p className="text-xs sm:text-sm font-mono">{expiryDate}</p>
            </div>
            {/* Simple QR Code Representation */}
            <div className="w-8 h-8 sm:w-12 sm:h-12 bg-white/20 rounded border-2 border-white/30 flex items-center justify-center">
              <div className="grid grid-cols-3 gap-0.5">
                {[...Array(9)].map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-0.5 h-0.5 sm:w-1 sm:h-1 ${Math.random() > 0.5 ? 'bg-white' : 'bg-transparent'}`}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Chip Representation */}
        <div className="absolute top-12 sm:top-16 left-4 sm:left-6 w-6 h-4 sm:w-8 sm:h-6 bg-yellow-400 rounded-sm opacity-80"></div>
      </div>
    </div>
  )
}