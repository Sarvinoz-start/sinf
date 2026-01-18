import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  ArrowLeft,
  BookOpen,
  BookText,
  Calculator,
  Globe,
  Languages,
  Laptop,
} from "lucide-react"
import Link from "next/link"

const subjects = [
  {
    id: "math",
    name: "Matematika",
    icon: Calculator,
    color: "bg-gradient-to-br from-blue-400 to-blue-600",
    emoji: "🔢",
  },
  {
    id: "native",
    name: "Ona tili",
    icon: BookText,
    color: "bg-gradient-to-br from-orange-400 to-orange-600",
    emoji: "📝",
  },
  {
    id: "reading",
    name: "O'qish",
    icon: BookOpen,
    color: "bg-gradient-to-br from-pink-400 to-pink-600",
    emoji: "📚",
  },
  {
    id: "computer",
    name: "Informatika",
    icon: Laptop,
    color: "bg-gradient-to-br from-green-400 to-green-600",
    emoji: "💻",
  },
  {
    id: "english",
    name: "Ingliz tili",
    icon: Languages,
    color: "bg-gradient-to-br from-purple-400 to-purple-600",
    emoji: "🇬🇧",
  },
  {
    id: "russian",
    name: "Rus tili",
    icon: Globe,
    color: "bg-gradient-to-br from-red-400 to-red-600",
    emoji: "🇷🇺",
  },
]

export default async function GradePage({
  params,
}: {
  params: Promise<{ gradeId: string }>
}) {
  const { gradeId } = await params
  const gradeNumber = Number.parseInt(gradeId)

  return (
    <div className='min-h-screen bg-gradient-to-b from-sky-200 to-green-100'>
      {/* Sarlavha */}
      <div className='bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 py-8'>
        <div className='container mx-auto px-4'>
          <Link href='/'>
            <Button variant='secondary' className='mb-4 font-bold'>
              <ArrowLeft className='mr-2 h-5 w-5' />
              Sinflarga qaytish
            </Button>
          </Link>
          <h1 className='text-balance text-center text-5xl font-black text-white drop-shadow-lg md:text-6xl'>
            {gradeNumber}-sinf - Fanni tanlang
          </h1>
        </div>
      </div>

      {/* Fanlar ro'yxati */}
      <div className='container mx-auto px-4 py-12'>
        <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {subjects.map(subject => (
            <Link
              key={subject.id}
              href={`/grade/${gradeId}/subject/${subject.id}`}
            >
              <Card
                className={`group overflow-hidden border-4 border-white ${subject.color} shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)] active:scale-95`}
              >
                <div className='flex flex-col items-center p-8 text-white'>
                  <div className='mb-4 text-7xl transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110'>
                    {subject.emoji}
                  </div>
                  <h2 className='text-balance text-center text-2xl font-black md:text-3xl'>
                    {subject.name}
                  </h2>
                  <p className='mt-2 text-center text-sm font-semibold opacity-90'>
                    O'rganish uchun bosing!
                  </p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
