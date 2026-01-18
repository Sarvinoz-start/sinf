import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, BookOpen, Lightbulb, PenTool } from "lucide-react"
import { getLessonContent } from "@/lib/lesson-data"

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ gradeId: string; subjectId: string }>
}) {
  const { gradeId, subjectId } = await params
  const grade = Number.parseInt(gradeId)
  const content = getLessonContent(grade, subjectId)

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-blue-50">
      {/* Sarlavha */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 py-8">
        <div className="container mx-auto px-4">
          <Link href={`/grade/${gradeId}`}>
            <Button variant="secondary" className="mb-4 font-bold">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Fanlarga qaytish
            </Button>
          </Link>
          <div className="text-center text-white">
            <h1 className="text-balance mb-2 text-4xl font-black drop-shadow-lg md:text-5xl">
              {content.emoji} {content.title}
            </h1>
            <p className="text-xl font-semibold md:text-2xl">{grade}-sinf</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-4xl space-y-8">
          {/* Dars mazmuni */}
          <Card className="border-4 border-purple-300 bg-white p-6 shadow-xl md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <BookOpen className="h-8 w-8 text-purple-600" />
              <h2 className="text-2xl font-black text-purple-900 md:text-3xl">📖 Mavzuni o'rganish</h2>
            </div>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg leading-relaxed text-gray-800">{content.lesson}</p>
            </div>
          </Card>

          {/* Misollar bo'limi */}
          <Card className="border-4 border-green-300 bg-gradient-to-br from-green-50 to-emerald-50 p-6 shadow-xl md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <Lightbulb className="h-8 w-8 text-green-600" />
              <h2 className="text-2xl font-black text-green-900 md:text-3xl">💡 Misollar</h2>
            </div>
            <div className="space-y-4">
              {content.examples.map((example, index) => (
                <div key={index} className="rounded-xl border-2 border-green-300 bg-white p-4 shadow-md">
                  <p className="text-lg font-semibold text-green-800">{index + 1}-misol:</p>
                  <p className="mt-2 text-lg leading-relaxed text-gray-800">{example}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Topshiriqlar bo'limi */}
          <Card className="border-4 border-orange-300 bg-gradient-to-br from-orange-50 to-amber-50 p-6 shadow-xl md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <PenTool className="h-8 w-8 text-orange-600" />
              <h2 className="text-2xl font-black text-orange-900 md:text-3xl">✏️ Amaliy topshiriqlar</h2>
            </div>
            <div className="space-y-4">
              {content.assignments.map((assignment, index) => (
                <div key={index} className="rounded-xl border-2 border-orange-300 bg-white p-5 shadow-md">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-lg font-black text-white">
                      {index + 1}
                    </span>
                    <p className="text-lg font-bold text-orange-800">{index + 1}-topshiriq</p>
                  </div>
                  <p className="text-lg leading-relaxed text-gray-800">{assignment}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Navigatsiya tugmalari */}
          <div className="flex flex-col gap-4 pt-4 sm:flex-row sm:justify-center">
            <Link href={`/grade/${gradeId}`}>
              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-lg font-bold text-white shadow-lg transition-all hover:scale-105 hover:from-purple-600 hover:to-pink-600 sm:w-auto"
              >
                Boshqa fanni tanlash
              </Button>
            </Link>
            <Link href="/">
              <Button
                size="lg"
                variant="outline"
                className="w-full border-2 border-purple-500 text-lg font-bold text-purple-700 shadow-lg transition-all hover:scale-105 hover:bg-purple-50 sm:w-auto bg-transparent"
              >
                Bosh sahifaga qaytish
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
