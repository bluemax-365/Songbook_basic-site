import { useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const ROOTS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

const TYPES = ['All', 'Major', 'Minor', 'Dom 7', 'Maj 7', 'Min 7', 'Sus2', 'Sus4', 'Dim', 'Aug']

const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced']

interface Chord {
  name: string
  root: string
  type: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  fingers: number
  tags: string[]
}

const allChords: Chord[] = [
  { name: 'C Major', root: 'C', type: 'Major', difficulty: 'Beginner', fingers: 3, tags: ['Open'] },
  { name: 'Cm', root: 'C', type: 'Minor', difficulty: 'Intermediate', fingers: 4, tags: ['Barre'] },
  { name: 'C7', root: 'C', type: 'Dom 7', difficulty: 'Intermediate', fingers: 3, tags: ['Open'] },
  { name: 'D Major', root: 'D', type: 'Major', difficulty: 'Beginner', fingers: 3, tags: ['Open'] },
  { name: 'Dm', root: 'D', type: 'Minor', difficulty: 'Beginner', fingers: 3, tags: ['Open'] },
  { name: 'D7', root: 'D', type: 'Dom 7', difficulty: 'Beginner', fingers: 3, tags: ['Open'] },
  { name: 'E Major', root: 'E', type: 'Major', difficulty: 'Beginner', fingers: 3, tags: ['Open'] },
  { name: 'Em', root: 'E', type: 'Minor', difficulty: 'Beginner', fingers: 2, tags: ['Open'] },
  { name: 'E7', root: 'E', type: 'Dom 7', difficulty: 'Beginner', fingers: 2, tags: ['Open'] },
  { name: 'F Major', root: 'F', type: 'Major', difficulty: 'Intermediate', fingers: 4, tags: ['Barre'] },
  { name: 'Fm', root: 'F', type: 'Minor', difficulty: 'Intermediate', fingers: 4, tags: ['Barre'] },
  { name: 'G Major', root: 'G', type: 'Major', difficulty: 'Beginner', fingers: 3, tags: ['Open'] },
  { name: 'Gm', root: 'G', type: 'Minor', difficulty: 'Intermediate', fingers: 4, tags: ['Barre'] },
  { name: 'G7', root: 'G', type: 'Dom 7', difficulty: 'Beginner', fingers: 3, tags: ['Open'] },
  { name: 'A Major', root: 'A', type: 'Major', difficulty: 'Beginner', fingers: 3, tags: ['Open'] },
  { name: 'Am', root: 'A', type: 'Minor', difficulty: 'Beginner', fingers: 2, tags: ['Open'] },
  { name: 'A7', root: 'A', type: 'Dom 7', difficulty: 'Beginner', fingers: 2, tags: ['Open'] },
  { name: 'Amaj7', root: 'A', type: 'Maj 7', difficulty: 'Beginner', fingers: 3, tags: ['Open'] },
  { name: 'B Major', root: 'B', type: 'Major', difficulty: 'Intermediate', fingers: 4, tags: ['Barre'] },
  { name: 'Bm', root: 'B', type: 'Minor', difficulty: 'Intermediate', fingers: 4, tags: ['Barre'] },
  { name: 'B7', root: 'B', type: 'Dom 7', difficulty: 'Intermediate', fingers: 3, tags: ['Open'] },
  { name: 'Dsus2', root: 'D', type: 'Sus2', difficulty: 'Beginner', fingers: 2, tags: ['Open'] },
  { name: 'Asus4', root: 'A', type: 'Sus4', difficulty: 'Beginner', fingers: 3, tags: ['Open'] },
  { name: 'Bdim', root: 'B', type: 'Dim', difficulty: 'Advanced', fingers: 3, tags: ['Movable'] },
]

const difficultyColor: Record<string, 'default' | 'secondary' | 'outline'> = {
  Beginner: 'secondary',
  Intermediate: 'default',
  Advanced: 'outline',
}

export default function Chords() {
  const [search, setSearch] = useState('')
  const [selectedRoot, setSelectedRoot] = useState<string | null>(null)
  const [selectedType, setSelectedType] = useState('All')
  const [selectedDifficulty, setSelectedDifficulty] = useState('All')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filtered = allChords.filter((chord) => {
    const matchesSearch = chord.name.toLowerCase().includes(search.toLowerCase())
    const matchesRoot = !selectedRoot || chord.root === selectedRoot
    const matchesType = selectedType === 'All' || chord.type === selectedType
    const matchesDiff = selectedDifficulty === 'All' || chord.difficulty === selectedDifficulty
    return matchesSearch && matchesRoot && matchesType && matchesDiff
  })

  return (
    <div className="min-h-screen">
      {/* Page header */}
      <div className="border-b border-white/20 bg-white/10 backdrop-blur-lg px-4 sm:px-6 py-8 sm:py-12">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Chord Library</h1>
          <p className="text-white/65 mt-2">
            {allChords.length} chords across all keys and types
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
        {/* Search + filter bar */}
        <div className="flex gap-2 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/55" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search chords…"
              className="glass-input w-full h-9 rounded-md pl-9 pr-3 text-sm"
            />
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setFiltersOpen((v) => !v)}
            aria-label="Toggle filters"
            className={filtersOpen ? 'bg-white/25' : ''}
          >
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
        </div>

        {/* Filters panel */}
        {filtersOpen && (
          <div className="glass rounded-xl p-4 mb-6 space-y-4">
            <div>
              <p className="text-xs font-medium text-white/60 mb-2 uppercase tracking-wide">
                Root
              </p>
              <div className="flex flex-wrap gap-1.5">
                {ROOTS.map((root) => (
                  <button
                    key={root}
                    onClick={() => setSelectedRoot(selectedRoot === root ? null : root)}
                    className={cn(
                      'px-2.5 py-1 rounded-md text-xs font-medium transition-all duration-150 border',
                      selectedRoot === root
                        ? 'bg-white/30 text-white border-white/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]'
                        : 'bg-white/10 hover:bg-white/20 border-white/20 text-white/80'
                    )}
                  >
                    {root}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-white/60 mb-2 uppercase tracking-wide">
                Type
              </p>
              <div className="flex flex-wrap gap-1.5">
                {TYPES.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={cn(
                      'px-2.5 py-1 rounded-md text-xs font-medium transition-all duration-150 border',
                      selectedType === type
                        ? 'bg-white/30 text-white border-white/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]'
                        : 'bg-white/10 hover:bg-white/20 border-white/20 text-white/80'
                    )}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-white/60 mb-2 uppercase tracking-wide">
                Difficulty
              </p>
              <div className="flex flex-wrap gap-1.5">
                {DIFFICULTIES.map((d) => (
                  <button
                    key={d}
                    onClick={() => setSelectedDifficulty(d)}
                    className={cn(
                      'px-2.5 py-1 rounded-md text-xs font-medium transition-all duration-150 border',
                      selectedDifficulty === d
                        ? 'bg-white/30 text-white border-white/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]'
                        : 'bg-white/10 hover:bg-white/20 border-white/20 text-white/80'
                    )}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSelectedRoot(null)
                  setSelectedType('All')
                  setSelectedDifficulty('All')
                  setSearch('')
                }}
              >
                Clear filters
              </Button>
            </div>
          </div>
        )}

        {/* Results count */}
        <p className="text-sm text-white/60 mb-4">
          {filtered.length} chord{filtered.length !== 1 ? 's' : ''} found
        </p>

        {/* Chord grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((chord) => (
              <Card key={chord.name} className="group cursor-pointer hover:bg-white/20 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,60,130,0.25)]">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <p className="font-semibold text-white">{chord.name}</p>
                    <Badge variant={difficultyColor[chord.difficulty]} className="text-[10px]">
                      {chord.difficulty}
                    </Badge>
                  </div>

                  {/* Placeholder fretboard diagram */}
                  <div className="h-20 rounded-md bg-white/10 border border-white/15 flex items-center justify-center mb-3">
                    <span className="text-xs text-white/40">Diagram</span>
                  </div>

                  <div className="flex gap-1 flex-wrap">
                    <Badge variant="outline" className="text-[10px]">
                      {chord.type}
                    </Badge>
                    {chord.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-[10px]">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center gap-3">
            <Search className="h-10 w-10 text-white/30" />
            <p className="font-medium text-white">No chords found</p>
            <p className="text-sm text-white/60">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  )
}
