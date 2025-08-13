"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, DollarSign } from "lucide-react"

export default function WhatsAppLeadPage() {
  const whatsappGroupLink = "https://chat.whatsapp.com/FOTXctFO4tODJiBEe4OKyb?mode=ems_copy_c"

  const handleJoinGroup = () => {
    window.open(whatsappGroupLink, "_blank")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 flex items-center justify-center p-3 sm:p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 sm:w-1.5 sm:h-1.5 bg-gradient-to-r from-green-300 to-green-500 rounded-full opacity-60 sm:opacity-80 animate-pulse shadow-sm"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${1.5 + Math.random() * 2}s`,
              boxShadow: "0 0 2px rgba(34, 197, 94, 0.4), 0 0 4px rgba(34, 197, 94, 0.2)",
            }}
          />
        ))}

        {[...Array(15)].map((_, i) => (
          <div
            key={`medium-${i}`}
            className="absolute w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 bg-gradient-to-r from-green-200 via-green-400 to-emerald-300 rounded-full opacity-50 sm:opacity-75"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `sparkleIntense ${2 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
              boxShadow: "0 0 4px rgba(34, 197, 94, 0.5), 0 0 8px rgba(34, 197, 94, 0.3)",
            }}
          />
        ))}

        {[...Array(8)].map((_, i) => (
          <div
            key={`large-${i}`}
            className="absolute w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-green-100 via-green-300 to-green-500 rounded-full opacity-40 sm:opacity-70"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `orbit ${4 + Math.random() * 3}s linear infinite`,
              animationDelay: `${Math.random() * 2}s`,
              boxShadow: "0 0 6px rgba(34, 197, 94, 0.6), 0 0 12px rgba(34, 197, 94, 0.4)",
            }}
          />
        ))}

        {[...Array(12)].map((_, i) => (
          <div
            key={`glow-${i}`}
            className="absolute w-3 h-3 sm:w-4 sm:h-4 bg-gradient-to-r from-green-200 to-emerald-200 rounded-full opacity-30 sm:opacity-50 blur-sm"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `floatGlow ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 4}s`,
              boxShadow: "0 0 8px rgba(34, 197, 94, 0.4), 0 0 16px rgba(34, 197, 94, 0.2)",
            }}
          />
        ))}
      </div>

      <Card className="w-full max-w-sm sm:max-w-md shadow-2xl border-0 bg-white/95 backdrop-blur relative z-10 mx-auto">
        <CardContent className="p-4 sm:p-6 md:p-8 text-center space-y-4 sm:space-y-6">
          <div className="flex justify-center">
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-2 sm:p-3 md:p-4 rounded-full shadow-lg">
                <img
                  src="https://imagepng.org/wp-content/uploads/2017/08/WhatsApp-icone.png"
                  alt="WhatsApp"
                  className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8"
                />
              </div>
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-lg overflow-hidden shadow-lg">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-aUPgl0Hm7uzlthI0J2n846lAEwybA6.png"
                  alt="KRS Bancas"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2 sm:space-y-3">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">Bancas Grátis para Apostas</h1>
            <p className="text-sm sm:text-base text-gray-600 font-medium">
              Ganhe dinheiro sem investir nada do seu bolso!
            </p>
            <div className="bg-green-50 p-2 sm:p-3 rounded-lg border border-green-200">
              <p className="text-green-700 font-semibold text-xs sm:text-sm">
                🎯 Bancas de R$ 10, 20, 30 e 60 disponíveis
              </p>
            </div>
          </div>

          <div className="space-y-2 sm:space-y-3 text-left">
            <div className="flex items-center gap-2 sm:gap-3">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0" />
              <span className="text-xs sm:text-sm text-gray-700 font-medium">Bancas 100% gratuitas</span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0" />
              <span className="text-xs sm:text-sm text-gray-700 font-medium">Sem investimento inicial</span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0" />
              <span className="text-xs sm:text-sm text-gray-700 font-medium">Suporte completo para iniciantes</span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0" />
              <span className="text-xs sm:text-sm text-gray-700 font-medium">Estratégias comprovadas</span>
            </div>
          </div>

          <Button
            onClick={handleJoinGroup}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-3 sm:py-4 text-sm sm:text-base transition-all duration-200 transform active:scale-95 hover:scale-105 shadow-lg touch-manipulation"
            size="lg"
          >
            <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            QUERO MINHA BANCA GRÁTIS
          </Button>

          <div className="space-y-1 sm:space-y-2">
            <p className="text-xs text-gray-500 font-extrabold leading-tight">
              Ao clicar no botão, você será redirecionado para o WhatsApp
            </p>
            <p className="text-xs text-orange-600 font-semibold">⚡ Vagas limitadas - Entre agora!</p>
          </div>
        </CardContent>
      </Card>

      <style jsx>{`
        @keyframes sparkleIntense {
          0%, 100% { 
            opacity: 0.3; 
            transform: scale(0.7) rotate(0deg); 
          }
          25% { 
            opacity: 0.7; 
            transform: scale(1.1) rotate(90deg); 
          }
          50% { 
            opacity: 0.8; 
            transform: scale(1.2) rotate(180deg); 
          }
          75% { 
            opacity: 0.6; 
            transform: scale(0.9) rotate(270deg); 
          }
        }
        
        @keyframes orbit {
          0% { 
            transform: translateX(0px) translateY(0px) rotate(0deg); 
            opacity: 0.3; 
          }
          25% { 
            transform: translateX(8px) translateY(-6px) rotate(90deg); 
            opacity: 0.6; 
          }
          50% { 
            transform: translateX(0px) translateY(-12px) rotate(180deg); 
            opacity: 0.7; 
          }
          75% { 
            transform: translateX(-8px) translateY(-6px) rotate(270deg); 
            opacity: 0.5; 
          }
          100% { 
            transform: translateX(0px) translateY(0px) rotate(360deg); 
            opacity: 0.3; 
          }
        }
        
        @keyframes floatGlow {
          0%, 100% { 
            transform: translateY(0px) translateX(0px) scale(0.8); 
            opacity: 0.2; 
          }
          33% { 
            transform: translateY(-8px) translateX(4px) scale(1.0); 
            opacity: 0.4; 
          }
          66% { 
            transform: translateY(4px) translateX(-4px) scale(0.9); 
            opacity: 0.3; 
          }
        }

        @media (max-width: 640px) {
          @keyframes sparkleIntense {
            0%, 100% { 
              opacity: 0.2; 
              transform: scale(0.6) rotate(0deg); 
            }
            50% { 
              opacity: 0.6; 
              transform: scale(1.0) rotate(180deg); 
            }
          }
          
          @keyframes orbit {
            0%, 100% { 
              transform: translateX(0px) translateY(0px) rotate(0deg); 
              opacity: 0.2; 
            }
            50% { 
              transform: translateX(0px) translateY(-8px) rotate(180deg); 
              opacity: 0.5; 
            }
          }
        }

        /* Hide v0 credits when published */
        :global([data-v0-t], [class*="v0-"], [id*="v0-"], *[class*="built"]:contains("v0")) {
          display: none !important;
          visibility: hidden !important;
          opacity: 0 !important;
        }
      `}</style>
    </div>
  )
}
