import Link from "next/link"
import { Card } from "@/components/ui/card"
import { BookOpen, Calculator, Globe, Languages, BookText, Laptop } from "lucide-react"

export default function HomePage() {
  const grades = [
    { id: 1, color: "from-blue-400 to-blue-600", icon: "📚" },
    { id: 2, color: "from-amber-400 to-amber-600", icon: "✏️" },
    { id: 3, color: "from-orange-400 to-orange-600", icon: "🎒" },
    { id: 4, color: "from-rose-400 to-rose-600", icon: "📖" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 to-emerald-200">
      <div className="relative overflow-hidden bg-gradient-to-r from-sky-400 via-purple-400 to-pink-400 pb-12 pt-16">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/chatgpt-20image-2017-20-d0-b4-d0-b5-d0-ba.png')" }}
        />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute right-10 top-5 h-16 w-16 animate-bounce rounded-full bg-yellow-300"></div>
          <div className="absolute left-20 top-8 h-12 w-12 animate-pulse rounded-full bg-white"></div>
          <div className="absolute right-1/4 top-12 text-4xl animate-bounce">🎈</div>
          <div className="absolute left-1/3 top-6 text-3xl animate-pulse">🌟</div>
        </div>

        <div className="container relative mx-auto px-4 text-center">
          <h1
            className="mb-4 text-balance font-black text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)]"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            🌈 O'quv Darsliklari 🎈
          </h1>
          <p className="text-balance text-xl font-bold text-white drop-shadow-lg md:text-3xl">
            Sinfingizni tanlang va o'rganishni boshlang!
          </p>
        </div>
      </div>

      {/* Sinf tanlash */}
      <div className="container mx-auto px-4 py-12">
        <div className="mb-16 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {grades.map((grade) => (
            <Link key={grade.id} href={`/grade/${grade.id}`}>
              <Card
                className={`group relative overflow-hidden border-4 border-white bg-gradient-to-br ${grade.color} shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)] active:scale-95`}
              >
                <div className="flex aspect-square flex-col items-center justify-center p-6 text-white">
                  <div className="mb-3 text-6xl transition-transform duration-300 group-hover:scale-110 md:text-7xl">
                    {grade.icon}
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-black drop-shadow-lg md:text-5xl">{grade.id}-SINF</div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Fanlar ko'rinishi */}
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-8 text-balance text-center text-3xl font-black text-purple-900 md:text-4xl">
            📚 Mavjud fanlar
          </h2>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {[
              { name: "Matematika", icon: Calculator, color: "bg-blue-500", emoji: "🔢" },
              { name: "Ona tili", icon: BookText, color: "bg-orange-500", emoji: "📝" },
              { name: "O'qish", icon: BookOpen, color: "bg-pink-500", emoji: "📚" },
              { name: "Informatika", icon: Laptop, color: "bg-green-500", emoji: "💻" },
              { name: "Ingliz tili", icon: Languages, color: "bg-purple-500", emoji: "🇬🇧" },
              { name: "Rus tili", icon: Globe, color: "bg-red-500", emoji: "🇷🇺" },
            ].map((subject) => (
              <Card
                key={subject.name}
                className={`border-4 border-white ${subject.color} p-6 text-white shadow-xl transition-all duration-300 hover:scale-105`}
              >
                <div className="text-center">
                  <div className="mb-2 text-4xl">{subject.emoji}</div>
                  <p className="text-balance text-lg font-bold leading-tight md:text-xl">{subject.name}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 py-8 text-center text-white">
        <p className="text-xl font-bold">🌟 O'rganing, mashq qiling va zavqlaning! 🌟</p>
      </div>
    </div>
  )
}
