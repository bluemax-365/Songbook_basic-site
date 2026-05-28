import { Link } from 'react-router-dom'
import { Search, Guitar, BookOpen, Zap } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const featuredChords = [
  { name: 'C Major', difficulty: 'Beginner', fingers: 3, tags: ['Major', 'Open'] },
  { name: 'G Major', difficulty: 'Beginner', fingers: 3, tags: ['Major', 'Open'] },
  { name: 'Am', difficulty: 'Beginner', fingers: 2, tags: ['Minor', 'Open'] },
  { name: 'F Major', difficulty: 'Intermediate', fingers: 4, tags: ['Major', 'Barre'] },
  { name: 'Dm', difficulty: 'Beginner', fingers: 3, tags: ['Minor', 'Open'] },
  { name: 'Em', difficulty: 'Beginner', fingers: 2, tags: ['Minor', 'Open'] },
]

const difficultyColor: Record<string, 'default' | 'secondary' | 'outline'> = {
  Beginner: 'secondary',
  Intermediate: 'default',
  Advanced: 'outline',
}

const features = [
  {
    icon: Guitar,
    title: 'Every Chord',
    description: 'Browse hundreds of guitar chords across all keys and voicings.',
  },
  {
    icon: BookOpen,
    title: 'Learn at Your Pace',
    description: 'Chords organised by difficulty — from open shapes to complex barre chords.',
  },
  {
    icon: Zap,
    title: 'Instant Reference',
    description: 'Clean diagrams and fingering guides you can pull up mid-practice.',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center gap-6 px-4 py-20 sm:py-32 text-center">
        <div className="flex flex-col items-center gap-4 max-w-2xl">
          <span className="rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-3 py-1 text-xs font-medium text-white/85">
            Your complete chord reference
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white drop-shadow-lg">
            Master Every Guitar Chord
          </h1>
          <p className="text-white/75 text-lg sm:text-xl max-w-xl">
            Clean diagrams, fingering guides, and chord progressions — everything you need, right
            when you need it.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/55" />
            <input
              type="search"
              placeholder="Search chords…"
              className="glass-input w-full h-9 rounded-md pl-9 pr-3 text-sm"
            />
          </div>
          <Link to="/chords" className={buttonVariants()}>
            Browse All
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 sm:px-6 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="glass rounded-2xl p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {features.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex flex-col items-center text-center gap-3 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-white">{title}</h3>
                  <p className="text-sm text-white/70">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured chords */}
      <section className="px-4 sm:px-6 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white">Popular Chords</h2>
              <p className="text-white/65 text-sm mt-1">Great shapes to start with</p>
            </div>
            <Link to="/chords" className={buttonVariants({ variant: 'outline' })}>
              View all
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredChords.map((chord) => (
              <Card
                key={chord.name}
                className="group cursor-pointer hover:bg-white/20 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,60,130,0.25)]"
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold text-lg text-white">{chord.name}</p>
                      <p className="text-xs text-white/60">
                        {chord.fingers} finger{chord.fingers !== 1 ? 's' : ''}
                      </p>
                    </div>
                    <Badge variant={difficultyColor[chord.difficulty]}>{chord.difficulty}</Badge>
                  </div>

                  {/* Placeholder fretboard */}
                  <div className="h-24 rounded-md bg-white/10 border border-white/15 flex items-center justify-center mb-3">
                    <span className="text-xs text-white/45">Chord diagram</span>
                  </div>

                  <div className="flex gap-1.5 flex-wrap">
                    {chord.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
