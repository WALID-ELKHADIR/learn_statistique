import type { Lesson } from '../types'
import { stageALessons } from './stageA'
import { stageBLessons } from './stageB'
import { stageC12Lessons } from './stageC12'
import { stageC345Lessons } from './stageC345'

export const lessons: Lesson[] = [...stageALessons, ...stageBLessons, ...stageC12Lessons, ...stageC345Lessons]

const byId = new Map(lessons.map((l) => [l.id, l]))
export const lessonById = (id: string) => byId.get(id)
